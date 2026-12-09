import { RenderMode, ServerRoute } from '@angular/ssr';
import { contentServerRoutes } from './data/routes.server.generated';

// Static shell routes; content routes (posts/tags) are generated from content.json
// by scripts/generate-routes.mjs into data/routes.server.generated.ts.
export const serverRoutes: ServerRoute[] = [
  ...contentServerRoutes,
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
    path: '**',
    renderMode: RenderMode.Prerender, // 404 fallback page
  },
];
