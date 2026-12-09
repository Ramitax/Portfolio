import { RenderMode, ServerRoute } from '@angular/ssr';

/**
 * All routes prerendered. Parameterized post/tag routes enumerate their
 * values via getPrerenderParams (read from generated content.json).
 */
export const serverRoutes: ServerRoute[] = [
  {
    path: '',
    renderMode: RenderMode.Prerender,
  },
  {
    path: 'archive',
    renderMode: RenderMode.Prerender,
  },
  {
    path: 'pensieve',
    renderMode: RenderMode.Prerender,
  },
  {
    path: 'pensieve/tags',
    renderMode: RenderMode.Prerender,
  },
  {
    path: 'pensieve/tags/:tagSlug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => {
      const { tags } = await import('./data/content.json');
      return tags.map((t) => ({ tagSlug: t.slug }));
    },
  },
  {
    path: 'pensieve/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => {
      const { posts } = await import('./data/content.json');
      return posts.map((p) => ({
        slug: p.slug.replace(/^\/pensieve\//, ''),
      }));
    },
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender, // 404 fallback page
  },
];
