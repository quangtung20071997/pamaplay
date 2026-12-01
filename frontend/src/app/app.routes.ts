import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'race',
  },
  {
    path: 'race',
    title: 'Đua Giải Đố — PamaPlay',
    loadComponent: () =>
      import('./features/race-game/pages/race-game-page/race-game-page.component').then(
        (m) => m.RaceGamePageComponent,
      ),
  },
  {
    path: 'rewards',
    title: 'Phần Thưởng Gia Đình — PamaPlay',
    loadComponent: () =>
      import('./features/rewards/pages/rewards-page/rewards-page.component').then(
        (m) => m.RewardsPageComponent,
      ),
  },
  {
    path: '**',
    redirectTo: 'race',
  },
];
