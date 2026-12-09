/**
 * Build script: converts content/ Markdown into typed JSON consumed by the app.
 * Port of gatsby-source-filesystem + gatsby-transformer-remark (+ plugins).
 *
 * - gray-matter for frontmatter
 * - marked for Markdown -> HTML (sanitized by Angular [innerHTML] at render time)
 * - marked renderer extras replicating Gatsby plugins:
 *   - external links get target=_blank + rel="noopener noreferrer nofollow"
 *   - local images resolved and rewritten to /images/... optimized assets
 *   - code fences with `lang:title=file` get a .code-title header
 *   - gatsby highlight markers (highlight-line / -next-line / -start / -end)
 *     are translated to highlight-line spans understood by the styles
 * - shiki for syntax highlighting with a custom theme matching the ported palette
 * Output: src/app/data/content.json (jobs, featured, projects, posts, tags)
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';
import { Marked } from 'marked';
import { gfmHeadingId } from 'marked-gfm-heading-id';
import { codeToHtml } from 'shiki';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const contentDir = path.join(root, 'content');
const outDir = path.join(root, 'src', 'app', 'data');

// ---------- helpers ----------

/** kebab-case, port of lodash _.kebabCase used for tag slugs */
function kebabCase(str) {
  return String(str)
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/[\s_.]+/g, '-')
    .toLowerCase()
    .replace(/^-+|-+$/g, '');
}

/** collect all .md files under dir (flat .md files or <dir>/index.md) */
function collectMarkdown(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      const index = path.join(full, 'index.md');
      if (fs.existsSync(index)) out.push({ filePath: index, folder: entry.name });
    } else if (entry.name.endsWith('.md')) {
      out.push({ filePath: full, folder: null });
    }
  }
  return out;
}

function stripGatsbyHighlightMarkers(code) {
  const line = /(\s*)\/\/\s*highlight-line\s*$/;
  const lineCheck = /\/\/\s*highlight-line\s*$/;
  const next = /^\s*\/\/\s*highlight-next-line\s*$/;
  const start = /^\s*\/\/\s*highlight-start\s*$/;
  const end = /^\s*\/\/\s*highlight-end\s*$/;
  const highlighted = new Set();
  const out = [];
  let from = null;
  for (const raw of code.split('\n')) {
    if (start.test(raw)) {
      from = out.length;
      continue;
    }
    if (end.test(raw)) {
      for (let j = from; j < out.length; j++) highlighted.add(j);
      from = null;
      continue;
    }
    if (next.test(raw)) {
      highlighted.add(out.length);
      continue;
    }
    out.push(raw.replace(line, '$1'));
    if (lineCheck.test(raw)) highlighted.add(out.length - 1);
  }
  return { code: out.join('\n'), highlighted };
}

const SHIKI_THEME = {
  name: 'portfolio',
  type: 'dark',
  colors: {
    'editor.background': '#112340',
    'editor.foreground': '#a2aabc',
  },
  settings: [
    { scope: ['comment'], settings: { foreground: '#5b6779', fontStyle: 'italic' } },
    { scope: ['string'], settings: { foreground: '#bae67e' } },
    { scope: ['constant.numeric'], settings: { foreground: '#ffae57' } },
    { scope: ['constant.language'], settings: { foreground: '#ffae57' } },
    { scope: ['keyword'], settings: { foreground: '#ffae57' } },
    { scope: ['keyword.operator'], settings: { foreground: '#5ccfe6' } },
    { scope: ['entity.name.function'], settings: { foreground: '#ffd580' } },
    { scope: ['entity.name.tag'], settings: { foreground: '#5ccfe6' } },
    { scope: ['entity.name.attribute'], settings: { foreground: '#ffd580' } },
    { scope: ['support.function'], settings: { foreground: '#ffd580' } },
    { scope: ['variable'], settings: { foreground: '#c3a6ff' } },
    { scope: ['variable.language'], settings: { foreground: '#ef6b73' } },
    { scope: ['punctuation'], settings: { foreground: '#a2aabc' } },
    { scope: ['meta'], settings: { foreground: '#a2aabc' } },
  ],
};

const EXTERNAL_HREF = /^(https?:)?\/\//i;

// ---------- shiki (async) pre-rendering ----------

/** Extract fenced code blocks from raw markdown and pre-render them with shiki. */
async function preRenderCodeBlocks(bodyRaw) {
  const body = bodyRaw.replace(/\r\n/g, '\n');
  const fence = /^[ \t]*(?:```+|~~~+)\s*([^\n]*)\n([\s\S]*?)\n[ \t]*(?:```+|~~~+)\s*$/gm;
  const cache = new Map();
  let m;
  while ((m = fence.exec(body)) !== null) {
    const info = m[1].trim();
    const raw = m[2];
    let language = info;
      const langMatch = language.match(/^([\w+-]+)(?::title=(.+))?$/);
      if (langMatch) language = langMatch[1];
    if (!cache.has(raw)) {
      const { code, highlighted } = stripGatsbyHighlightMarkers(raw);
      let html;
      try {
        html = await codeToHtml(code, { lang: language || 'text', theme: SHIKI_THEME });
      } catch {
        html = `<pre class="shiki"><code>${escapeHtml(code)}</code></pre>`;
      }
      const lines = String(html).split('\n');
      const wrapped = lines.map((l, idx) =>
        /^<span class="line">/.test(l) && highlighted.has(idx)
          ? `<span class="highlight-line">${l}</span>`
          : l,
      );
      cache.set(raw, wrapped.join('\n'));
    }
  }
  return cache;
}

// ---------- markdown renderer ----------

const md = new Marked({ gfm: true });
md.use(gfmHeadingId({ prefix: 'post-' }));

function renderMarkdown(body, sourceDir, codeCache) {
  const renderer = {
    // gatsby-remark-external-links equivalent
    link({ href, title, tokens }) {
      const text = this.parser.parseInline(tokens);
      const titleAttr = title ? ` title="${title}"` : '';
      if (EXTERNAL_HREF.test(href)) {
        return `<a href="${href}"${titleAttr} target="_blank" rel="noopener noreferrer nofollow">${text}</a>`;
      }
      return `<a href="${href}"${titleAttr}>${text}</a>`;
    },
    // gatsby-remark-images equivalent: local images -> /images/... assets
    image({ href, title, text }) {
      const titleAttr = title ? ` title="${title}"` : '';
      if (EXTERNAL_HREF.test(href)) {
        return `<img src="${href}" alt="${text}"${titleAttr} loading="lazy" />`;
      }
      const abs = path.resolve(sourceDir, decodeURIComponent(href.split('/').pop()));
      const publicPath = copyImage(abs);
      return `<img src="${publicPath}" alt="${text}"${titleAttr} loading="lazy" />`;
    },
    // shiki highlighting is pre-rendered asynchronously before parsing
    code({ lang, text }) {
      const tm = String(lang || '').match(/^([\w+-]+)(?::title=(.+))?$/);
      const title = tm && tm[2] ? tm[2] : null;
      const titleEl = title ? `<div class="code-title">${escapeHtml(title)}</div>` : '';
      const html = codeCache.get(text.replace(/\r\n/g, '\n')) ?? `<pre><code>${escapeHtml(text)}</code></pre>`;
      return `<div class="code-block">${titleEl}${html}</div>`;
    },
  };
  md.use({ renderer });
  return md.parse(body, { async: false });
}

function escapeHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// ---------- images ----------

const copiedImages = new Map();

function copyImage(absPath) {
  if (copiedImages.has(absPath)) return copiedImages.get(absPath);
  if (!fs.existsSync(absPath)) {
    console.warn(`  ! missing image: ${absPath}`);
    return '';
  }
  const rel = path.relative(contentDir, absPath).replace(/\\/g, '/');
  const dest = path.join(root, 'public', 'images', rel);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(absPath, dest);
  const url = `/images/${rel}`;
  copiedImages.set(absPath, url);
  return url;
}

// ---------- content builders ----------

async function buildJobs() {
  const entries = collectMarkdown(path.join(contentDir, 'jobs'));
  const jobs = [];
  for (const { filePath } of entries) {
    const { data, content } = matter(fs.readFileSync(filePath, 'utf8'));
    const codeCache = await preRenderCodeBlocks(content);
    jobs.push({
      title: data.title,
      company: data.company,
      range: data.range,
      url: data.url,
      date: String(data.date),
      html: renderMarkdown(content, path.dirname(filePath), codeCache),
    });
  }
  return jobs.sort((a, b) => new Date(b.date) - new Date(a.date));
}

async function buildFeatured() {
  const entries = collectMarkdown(path.join(contentDir, 'featured'));
  const featured = [];
  for (const { filePath } of entries) {
    const { data, content } = matter(fs.readFileSync(filePath, 'utf8'));
    const codeCache = await preRenderCodeBlocks(content);
    const cover = data.cover
      ? copyImage(path.resolve(path.dirname(filePath), data.cover))
      : '';
    featured.push({
      order: Number(data.date),
      title: data.title,
      cover,
      tech: data.tech ?? [],
      github: data.github || '',
      external: data.external || '',
      cta: data.cta || '',
      html: renderMarkdown(content, path.dirname(filePath), codeCache),
    });
  }
  return featured.sort((a, b) => a.order - b.order);
}

async function buildProjects() {
  const entries = collectMarkdown(path.join(contentDir, 'projects'));
  const projects = [];
  for (const { filePath } of entries) {
    const { data, content } = matter(fs.readFileSync(filePath, 'utf8'));
    const codeCache = await preRenderCodeBlocks(content);
    projects.push({
      date: String(data.date),
      title: data.title,
      tech: data.tech ?? [],
      github: data.github || '',
      external: data.external || '',
      company: data.company || '',
      ios: data.ios || '',
      android: data.android || '',
      showInProjects: data.showInProjects !== false,
      html: renderMarkdown(content, path.dirname(filePath), codeCache),
    });
  }
  return projects.sort((a, b) => new Date(b.date) - new Date(a.date));
}

async function buildPosts() {
  const entries = collectMarkdown(path.join(contentDir, 'posts'));
  const posts = [];
  for (const { filePath } of entries) {
    const { data, content } = matter(fs.readFileSync(fs.realpathSync(filePath), 'utf8'));
    const codeCache = await preRenderCodeBlocks(content);
    posts.push({
      title: data.title,
      description: data.description || '',
      date: data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date),
      draft: data.draft === true,
      slug: data.slug,
      tags: data.tags ?? [],
      html: renderMarkdown(content, path.dirname(filePath), codeCache),
    });
  }
  return posts.filter((p) => !p.draft).sort((a, b) => new Date(b.date) - new Date(a.date));
}

function buildTags(posts) {
  const counts = new Map();
  for (const post of posts) {
    for (const tag of post.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([name, count]) => ({ name, slug: kebabCase(name), count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

async function main() {
  fs.mkdirSync(outDir, { recursive: true });

  const jobs = await buildJobs();
  const featured = await buildFeatured();
  const projects = await buildProjects();
  const posts = await buildPosts();
  const tags = buildTags(posts);

  fs.writeFileSync(
    path.join(outDir, 'content.json'),
    JSON.stringify({ jobs, featured, projects, posts, tags }, null, 2),
  );

  console.log(
    `content.json: ${jobs.length} jobs, ${featured.length} featured, ${projects.length} projects, ${posts.length} posts, ${tags.length} tags; ${copiedImages.size} images copied`,
  );
}

main();
