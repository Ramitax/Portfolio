import { Routes } from '@angular/router';
import { contentServerRoutes } from './data/routes.server.generated';

// Content-derived client routes: post detail pages and tag pages. The route
// list is generated from content.json by scripts/generate-routes.mjs, mirroring
// the original URL scheme (frontmatter slugs and kebab-cased tags).
// Post and tag pages are wired in Phase 5; until then they load a placeholder.
const postTagRoutes: Routes = contentServerRoutes.map((r) => ({
  path: r.path,
  loadComponent: () =>
    import('./features/pensieve/post-tag-placeholder').then((m) => m.PostTagPlaceholder),
}));

export const routes: Routes = [
  {
    path: '',
    title: 'Brittany Chiang | Software Engineer',
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
  },
  {
    path: 'archive',
    title: 'Archive | Brittany Chiang',
    loadComponent: () => import('./features/archive/archive').then((m) => m.Archive),
  },
  {
    path: 'pensieve',
    title: "Brittany's Pensieve | Brittany Chiang",
    loadComponent: () => import('./features/pensieve/pensieve').then((m) => m.Pensieve),
  },
  {
    path: 'pensieve/tags',
    title: 'Tags | Pensieve | Brittany Chiang',
    loadComponent: () => import('./features/pensieve/tags/tags').then((m) => m.Tags),
  },
  ...postTagRoutes,
  {
    path: '**',
    title: '404 Page Not Found | Brittany Chiang',
    loadComponent: () => import('./features/not-found/not-found').then((m) => m.NotFound),
  },
];
