import { Routes } from '@angular/router';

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
  {
    path: '**',
    title: '404 Page Not Found | Brittany Chiang',
    loadComponent: () => import('./features/not-found/not-found').then((m) => m.NotFound),
  },
];
