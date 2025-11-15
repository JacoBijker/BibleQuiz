import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./pages/home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'campaign',
    loadComponent: () => import('./pages/campaign-map/campaign-map.component').then((m) => m.CampaignMapComponent),
  },
  {
    path: 'quiz-setup/:bookId',
    loadComponent: () => import('./pages/quiz-setup/quiz-setup.component').then((m) => m.QuizSetupComponent),
  },
  {
    path: 'quiz/:bookId/:difficulty',
    loadComponent: () => import('./pages/quiz/quiz.component').then((m) => m.QuizComponent),
  },
  {
    path: 'quick-play',
    loadComponent: () => import('./pages/quick-play/quick-play.component').then((m) => m.QuickPlayComponent),
  },
  {
    path: 'settings',
    loadComponent: () => import('./pages/settings/settings.component').then((m) => m.SettingsComponent),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
];
