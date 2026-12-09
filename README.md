# Portfolio (Angular)

Angular migration of [bchiang7/v4](https://github.com/bchiang7/v4) — the
portfolio of [Brittany Chiang](https://brittanychiang.com) (Gatsby/React →
Angular 22). See [MIGRATION.md](./MIGRATION.md) for the full mapping,
decisions and differences.

> **Attribution:** design and original code by [Brittany Chiang](https://brittanychiang.com)
> (MIT). This port keeps her credit in the footer and in
> [LICENSE](./LICENSE)/[NOTICE](./NOTICE). Replace the placeholder personal
> content with your own before publishing.

## Stack

- Angular 22 (standalone components, signals, zoneless, strict TypeScript, SCSS)
- Static prerendering for every route (`@angular/ssr`, `RenderMode.Prerender`)
- Content pipeline: `content/**/*.md` → typed JSON (`gray-matter` + `marked` + `shiki`)
- Image optimization: `sharp` → WebP/AVIF variants (400/700/1000w + full)
- Self-hosted OFL fonts: Inter + JetBrains Mono (`@fontsource`)
- No GPL dependencies (scrollreveal replaced by an IntersectionObserver directive)

## Getting started

```bash
npm install
npm start          # dev server at http://localhost:4200
```

## Scripts

| Command | What it does |
|---|---|
| `npm start` | Dev server |
| `npm run content` | Regenerates `src/app/data/content.json`, prerender routes and optimized images from `content/` |
| `npm run build` | Content pipeline + production build (static, prerendered) |
| `npm test` | Vitest unit tests |
| `npm run lint` | ESLint (angular-eslint) |
| `npm run serve:ssr:portfolio` | Serve the prerendered output locally |

## Make it yours

1. Edit `src/app/config.ts` (name, email, socials, nav, GitHub repo).
2. Replace the Markdown under `content/` (jobs, featured, projects, posts).
3. Replace `public/images/me.jpg`, `public/resume.pdf` and `public/og.png`.
4. Re-run `npm run content`.

## Deploy to GitHub Pages

1. Push the repo to GitHub.
2. In **Settings → Pages**, set Source to **GitHub Actions**.
3. Set `BASE_HREF` in `.github/workflows/deploy.yml`:
   - `/<repo-name>/` for `https://<user>.github.io/<repo>/`
   - `/` for a custom domain or user page.
4. Push to `main` (or run the workflow manually). The workflow builds the
   static site, copies `404.html` and deploys it.

Any static host works (Cloudflare Pages, Netlify): the build output is fully
static under `dist/portfolio/browser`.

## License & credits

- Derived from [bchiang7/v4](https://github.com/bchiang7/v4) by Brittany Chiang — MIT (see [LICENSE](./LICENSE), [NOTICE](./NOTICE)).
- Fonts: [Inter](https://github.com/rsms/inter) and [JetBrains Mono](https://www.jetbrains.com/lp/mono/) (SIL OFL 1.1), self-hosted via @fontsource.
- Dependencies are all permissively licensed; verify with `npx license-checker --summary`.
