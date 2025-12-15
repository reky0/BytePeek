import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./components/pages/home/home.page').then( m => m.HomePage),
    title: 'BytePeek | Home'
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'demo',
    loadComponent: () => import('./components/pages/demo/demo.page').then( m => m.DemoPage),
    title: 'BytePeek | Demo'
  }
];
