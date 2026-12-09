# MIGRATION.md — bchiang7/v4 (Gatsby 3 + React 17) → Angular

Migration of the portfolio in `../React` (bchiang7/v4, MIT © 2018 Brittany Chiang) to a new Angular application. Target: latest stable Angular verified at execution time (22.3.2 as of this audit; re-verify with `npm view @angular/core version` before `ng new`). Destination folder: sibling `portfolio-angular/`. Original project left untouched.

**Goal:** a faithful replica of design, animations, behavior, accessibility and SEO, using modern Angular practices (standalone components, signals, zoneless, control flow, `@angular/ssr` static prerender). Where a React/Gatsby library has no Angular equivalent, replace it with an Angular-native or self-written implementation, documented here.

## 1. Source audit summary

- **Stack:** Gatsby 3.4, React 17, styled-components 5, gatsby-transformer-remark, gatsby-plugin-image/sharp, react-helmet, react-transition-group 4, animejs 3, scrollreveal 4 (webpack-nulled during SSR in `gatsby-node.js:76-88`), lodash, prismjs, plugins: manifest, offline, sitemap, robots-txt, GA (retired UA-45666519-2), netlify (installed but unregistered — dead dep).
- **Routes:** `/`, `/404`, `/archive`, `/pensieve`, `/pensieve/tags`, dynamic post pages from raw frontmatter `slug` (e.g. `/pensieve/dark-mode-toggle`) and `/pensieve/tags/<kebabCase(tag)>/` (`gatsby-node.js:36-62`).
- **Content types & fields** (all queried at build time, no runtime GraphQL):
  - *job* (`content/jobs/*/index.md`): `date, title, company, location (queried, never rendered), range, url` + markdown body; sorted `date DESC`.
  - *featured* (`content/featured/*/index.md`): `date ('1'|'2'|'3'), title, cover (image), tech[], github, external, cta` + body; sorted `date ASC`.
  - *project* (`content/projects/*.md`): `date, title, tech[], github, external, showInProjects, ios, android, company` + body; homepage filters `showInProjects ne false`.
  - *post* (`content/posts/*/index.md`): `title, description, date, slug, tags[], draft` + body; drafts excluded.
  - Hero, about, contact copy is **hardcoded in JSX**, not markdown (`hero.js:58-87`, `about.js:106-140`, `contact.js:55-70`).
- **Design tokens** (`src/styles/variables.js`): colors (dark-navy `#020c1b`, navy `#0a192f`, light-navy `#112240`, lightest-navy `#233554`, slate `#8892b0`, light-slate `#a8b2d1`, lightest-slate `#ccd6f6`, white `#e6f1ff`, green `#64ffda`, green-tint, pink, blue), font sizes (`--fz-xs 13px` … `--fz-heading 32px`), `--border-radius 4px`, `--nav-height 100px`, `--nav-scroll-height 70px`, `--tab-height 42px`, `--tab-width 120px`, `--easing cubic-bezier(0.645,0.045,0.355,1)`, `--transition all 0.25s …`. Breakpoints (max-width): 330/400/480/600/768/900/1080/1200/1400 (`theme.js:5-14`). Delays: `navDelay 1000ms`, `loaderDelay 2000ms` (`utils/index.js:6-7`).
- **Layout metrics:** `main` max-width 1600px, padding `200px 150px` (→ `200px 100px` ≤1080, `150px 50px` ≤768, `125px 25px` ≤480); `section` max-width 1000px, padding 100/80/60px. Section numbering via CSS counters reset on the home page container (`pages/index.js:7-9`).
- **Assets:** self-hosted Calibre (Klim, commercial) + SF Mono (Apple) binaries in `src/fonts/` — **not** redistributable; `resume.pdf`, `og.png`, favicon set; photos (`me.jpg`, featured covers) are personal imagery.

## 2. Component / behavior map

| Source | Behavior to replicate | Angular destination |
|---|---|---|
| `layout.js` | Loader gate on `/` only, hash scroll + focus, global external-link retargeting (`target=_blank rel="noopener noreferrer"`), skip link | Shell layout component; link service/directive for external links |
| `loader.js` | anime.js hexagon `stroke-dashoffset` logo draw (~2s), body `hidden` class, fades out | `loader` component; animejs (MIT) browser-only, or CSS keyframes fallback |
| `nav.js` | Fixed 100px header, hides on scroll-down (`translateY(-70px)`), shrinks to 70px on scroll-up, translucent bg + shadow after 50px, numbered links, resume button, stagger mount (home delays ×100ms), reduced-motion static branch | `nav` component + `ScrollDirectionService` (signals) |
| `menu.js` | Mobile ≤768: hamburger morph, right sidebar `min(75vw,400px)`, overlay, closes on Esc/click-outside/route change/resize>768, focus trap, `aria-hidden`, body blur | `mobile-menu` component + `appClickOutside` directive |
| `side.js` + `social.js` + `email.js` | Fixed 40px rails, hidden ≤768, delayed mount, vertical email `writing-mode: vertical-rl` | `side-social`, `side-email` components |
| `footer.js` | Credit, mobile socials, GitHub stars/forks via runtime fetch of `api.github.com/repos/bchiang7/v4` (prod only, hidden on failure) | `footer` component + `HttpClient` with fallback, configurable repo |
| `sections/hero.js` | 100vh, 5-element stagger (navDelay + i·100ms fadeup) | `hero` component, CSS `animate.enter`/transitions with `--delay` |
| `sections/about.js` | Reveal on scroll, skills list, photo `mix-blend-mode: multiply` + grayscale + offset green frame on hover | `about` component + `appReveal` directive |
| `sections/jobs.js` | ARIA tabs (tablist/tab/tabpanel, roving tabindex), ArrowUp/Down only (no Home/End — bug in source), sliding highlight translateY/X, panels min-height 340px ≥700px, markdown HTML panels | `jobs` component; hand-rolled ARIA tabs (evaluate `@angular/aria`) |
| `sections/featured.js` | Reveal title + per-card stagger (i·100ms), alternating odd/even layout, tinted cover, CTA button variant, clickable card via `:before` overlay | `featured` component |
| `sections/projects.js` | 6-card grid (limit), Show More/Less (extra cards stagger 100ms), fadeup transitions, archive link | `projects` component, signals |
| `sections/contact.js` | Reveal, mailto CTA | `contact` component |
| `hooks/*` | `useOnClickOutside`, `usePrefersReducedMotion`, `useScrollDirection` (rAF-throttled) | Directives `appClickOutside`, `appOnScreen`; service with `matchMedia` signal |
| `head.js` | Helmet meta/OG/Twitter/canonical + JSON-LD not present (add) | `SeoService` with Angular `Title`/`Meta` |
| `styles/GlobalStyle.js` | Reset, selection, scrollbar, focus, skip-link, `.numbered-heading` counters, print styles (`Print` media block) | `styles.scss` global + component-scoped SCSS |
| `styles/TransitionStyles.js` | `fade`/`fadeup`/`fadedown` 300ms enter classes (CSSTransition) | CSS keyframes + `animate.enter`/`animate.leave` with `--delay` stagger |
| `styles/PrismStyles.js` | Hand-rolled token colors (bg `#112340`, blue `#5ccfe6`, purple `#c3a6ff`, green `#bae67e`, yellow `#ffd580`, orange `#ffae57`, red `#ef6b73`), `.gatsby-code-title` badges, line numbers off | Port palette to SCSS; code titles via build script wrapper |

## 3. Equivalence table (React/Gatsby → Angular)

| Original | Replacement | Rationale / notes |
|---|---|---|
| Gatsby SSG + GraphQL | `@angular/ssr` prerender (`RenderMode.Prerender`, `getPrerenderParams`), static `outputMode`, hydration `withEventReplay()` | Data flattened at build; no GraphQL |
| `gatsby-source-filesystem` + `gatsby-transformer-remark` | `scripts/build-content.mjs` (`gray-matter` + `marked`/`unified`, MIT) → typed JSON/TS in `src/app/data/` | One interface per content type; render with `[innerHTML]` (auto-sanitized) |
| `gatsby-remark-prismjs` + code-titles | `shiki` or `prismjs` (MIT) inside the build script; `.code-title` wrapper | Reproduce token classes for the ported Prism SCSS |
| `gatsby-remark-external-links` | Marked renderer adds `target=_blank rel="noopener noreferrer"` (source adds `nofollow`) | Build-time, deterministic |
| `gatsby-plugin-image` / sharp | `NgOptimizedImage` + `scripts/optimize-images.mjs` (sharp, Apache-2.0) → WebP/AVIF srcset | Largest pipeline item; blurred/traced placeholders approximated |
| `react-helmet` / `head.js` | `SeoService` (`Title`, `Meta`, canonical, OG, Twitter, JSON-LD Person) | JSON-LD added (source lacks it) |
| styled-components theme/GlobalStyle/mixins | SCSS + CSS custom properties on `:root`, mixins, global `styles.scss` | No CSS-in-JS, no Tailwind |
| react-transition-group | CSS transitions/keyframes + `animate.enter`/`animate.leave`, `--delay` stagger | `@angular/animations` deprecated since 20.2 — not used |
| animejs 3 (loader) | animejs 3.x (MIT) browser-only after hydration (v4 API differs); fallback: CSS `stroke-dashoffset` keyframes | |
| scrollreveal (GPL-3.0) | **Own** `appReveal` directive (IntersectionObserver + CSS transition), params like `srConfig` (origin, distance, duration, delay, opacity, easing `cubic-bezier(0.645,0.045,0.355,1)`, viewFactor 0.25), one-shot | License-forbidden in original |
| lodash | RxJS (`throttleTime`, `auditTime`) / `requestAnimationFrame` / native | No lodash |
| prop-types | TS types + `input()` | |
| `useScrollDirection` | `ScrollDirectionService` with signals (direction, threshold, `scrolledToTop`) | Fix source bug knowingly or replicate: nav passes `'down'` where an object is expected |
| `useOnScreen` | `appOnScreen` directive (IntersectionObserver) | |
| `useOnClickOutside` | `appClickOutside` directive | |
| `usePrefersReducedMotion` | `ReducedMotionService` (`matchMedia` → signal) | All motion respects it |
| `gatsby-browser.js`/`gatsby-ssr.js` | Router `withInMemoryScrolling({anchorScrolling:'enabled', scrollPositionRestoration:'enabled'})`; noscript/fonts preload in `index.html` | Source files are empty stubs |
| manifest + offline plugins | `manifest.webmanifest`; service worker optional (`@angular/pwa`) — **offline plugin omitted by default** (cache-busting issues after migration) | |
| sitemap + robots-txt plugins | `scripts/generate-seo-files.mjs` from the prerendered route table | |
| GA plugin (retired UA id) | **Omitted.** Optional GA4/GoatCounter/Umami flag behind env; no tracking by default | Source property no longer collects |
| `gatsby-plugin-netlify` | Omitted (dead dep in source); optional `_headers`/`netlify.toml` | |
| GitHub stars/forks fetch | `HttpClient` + `provideHttpClient(withFetch())`, error fallback, repo configurable | Source hides counts on failure — keep |
| CSS counters section numbering | Keep CSS counters (`.numbered-heading`) | Pure CSS, portable |
| Calibre + SF Mono fonts | Self-hosted OFL via `@fontsource/*`; sans candidates: Inter (closest metric relative in original stack: `'Calibre','Inter',…`), Figtree, Hanken Grotesk — pick closest to Calibre and justify; mono: JetBrains Mono / Fira Code / IBM Plex Mono; `font-display: swap`, preload critical only | **Original binaries not copied** (commercial/restricted licenses) |
| Inline SVG icons (16 components) | Port as standalone Angular icon components (repo is MIT; brand marks used nominatively as in source) | Keep original geometry (loader hexagon/B monogram) |
| husky + lint-staged | Optional, omitted initially | |

## 4. Decisions & differences

1. **Loader on prerendered HTML:** the source gates the home page behind a 2s overlay (`body.hidden`). The prerender must emit full content; the loader becomes a client-only overlay that hides content until dismissed (with `prefers-reduced-motion` bypass). Visible difference: no-JS users get content immediately (improvement).
2. **Reduced-motion:** source renders a *different component tree* under reduced motion; Angular port uses one tree with CSS/media conditions (safer for hydration).
3. **Jobs tabs keyboard nav:** source supports only ArrowUp/Down (missing Left/Right/Home/End, and a `null`-arithmetic bug). Port replicates the ARIA pattern and adds the missing keys (documented improvement).
4. **GA removed** (retired UA property); optional flag only.
5. **Offline/service worker off by default.**
6. **404:** served via wildcard route; host fallback (`404.html`) configured in deploy.
7. **Personal content** (name, email, socials, resume, copy, photos) stays Brittany Chiang's verbatim in `src/app/config.ts` + `content/` only as placeholder, marked for replacement; hero/about/contact copy moves from JSX into config/content so it is trivially editable.
8. **Attribution:** MIT notice + visible credit to Brittany Chiang (README + footer) preserved.
9. **Orphan assets not ported:** `content/projects/images/*`, `src/images/demo.png`, `src/images/ups-shot.jpg`, stale `src/images/favicons/*`.
10. **`location` job field** queried in source but never rendered — dropped from the interface (noted here).

## 5. Risks / open items for Phase 1

- Re-verify Angular stable version and CLI flags at install time (angular.dev).
- Icon glyph provenance (Feather-style files carry no headers) — geometry is MIT-covered as repo code; keep attribution note.
- Featured `date: '1'|'2'|'3'` sort keys → treat as explicit `order` field in the build script.
- Post slugs come from frontmatter (`/pensieve/…`); route table must be generated from data to keep URLs identical.
- Image pipeline fidelity (srcset/AVIF/AVIF + placeholder) is the biggest visual-fidelity risk.
