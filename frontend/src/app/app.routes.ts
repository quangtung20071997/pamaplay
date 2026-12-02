import { inject } from '@angular/core';
import { map, take } from 'rxjs';
import { AgePreferenceService } from './core/services/age-preference.service';
import type { RaceGamePageComponent } from './features/race-game/pages/race-game-page/race-game-page.component';
import { CanDeactivateFn, Router, Routes } from '@angular/router';

const leaveRace: CanDeactivateFn<RaceGamePageComponent> = (page) => page.confirmLeave();

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'PamaPlay — Cùng nhau tìm quy luật',
    loadComponent: () =>
      import('./features/home/pages/home-page/home-page.component').then(
        (m) => m.HomePageComponent,
      ),
  },
  {
    path: 'race',
    canActivate: [
      () => {
        const home = inject(Router).parseUrl('/');
        return inject(AgePreferenceService)
          .getSelectedAge()
          .pipe(
            take(1),
            map((age) => age !== null || home),
          );
      },
    ],
    canDeactivate: [leaveRace],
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
    redirectTo: '',
  },
];
