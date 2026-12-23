import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'home' },
  {
    path: 'home',
    loadComponent: () => import('./user/home/home').then((module) => module.Home),
  },
  {
    path: 'menu',
    loadComponent: () => import('./user/menu/menu').then((module) => module.Menu),
  },
  {
    path: 'booking',
    loadComponent: () => import('./user/booking/booking').then((module) => module.Booking),
  },
  {
    path: 'about',
    loadComponent: () => import('./user/about/about').then((module) => module.About),
  },
  {
    path: 'notifications',
    loadComponent: () =>
      import('./user/notifications/notifications').then((module) => module.Notifications),
  },
  { path: '**', redirectTo: 'home' },
];
