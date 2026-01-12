import { Routes } from '@angular/router';
import { TabsComponent } from './tabs.component';

export const routes: Routes = [

  {
    path: '',
    component: TabsComponent,
    children: [
      {
        path: 'home',
        loadComponent: () => import('../../pages/home/home.page').then(m => m.HomePage),
        title: 'BytePeek | Home'
      },
      {
        path: 'search',
        loadComponent: () => import('../../pages/search/search.page').then(m => m.SearchPage),
        title: 'BytePeek | Search'
      },
      {
        path: 'favorites',
        loadComponent: () => import('../../pages/favorites/favorites.page').then(m => m.FavoritesPage),
        title: 'BytePeek | Favorites'
      },
      {
        path: 'settings',
        loadComponent: () => import('../../pages/settings/settings.page').then(m => m.SettingsPage),
        title: 'BytePeek | Settings'
      },
      {
        path: ':categoryId/:topicId',
        loadComponent: () => import('../../pages/topic/topic.page').then(m => m.TopicPage),
        title: 'BytePeek | Topic'
      },
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full',
      }
    ]
  }

];
