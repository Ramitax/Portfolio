import { RenderMode, ServerRoute } from '@angular/ssr';

// Every route is prerendered; dynamic post/tag routes are appended by the
// routes server file once the content pipeline (Phase 2) generates them.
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
    path: '**',
    renderMode: RenderMode.Prerender, // 404 fallback page
  },
];
