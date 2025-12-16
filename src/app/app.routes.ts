import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./components/core/tabs/tabs.routes').then((m) => m.routes),
  },
  {
    path: 'demo',
    loadComponent: () => import('./components/pages/demo/demo.page').then( m => m.DemoPage),
    title: 'BytePeek | Demo'
  }
];
