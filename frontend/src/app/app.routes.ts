import { inject } from '@angular/core';
import { map, take } from 'rxjs';
import { AgePreferenceService } from './core/services/age-preference.service';
import type { RaceGamePageComponent } from './features/race-game/pages/race-game-page/race-game-page.component';
import { CanActivateFn, CanDeactivateFn, Router, Routes } from '@angular/router';
import { availableAt, games, GameId, FamilyGameId } from './core/models/game-library';
import type { FamilyGamePage } from './features/family-games/family-game.page';

const leaveRace: CanDeactivateFn<RaceGamePageComponent> = (page) => page.confirmLeave();
const leaveFamilyGame: CanDeactivateFn<FamilyGamePage> = (page) => page.confirmLeave();
const ageGuard =
  (game: GameId): CanActivateFn =>
  () => {
    const home = inject(Router).parseUrl('/');
    return inject(AgePreferenceService)
      .getSelectedAge()
      .pipe(
        take(1),
        map((age) => availableAt(game, age) || home),
      );
  };

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'PamaPlay — Cả nhà cùng chơi',
    loadComponent: () =>
      import('./features/home/pages/home-page/home-page.component').then(
        (m) => m.HomePageComponent,
      ),
  },
  {
    path: games.race.path,
    canActivate: [ageGuard('race')],
    canDeactivate: [leaveRace],
    title: 'Đua Giải Đố — PamaPlay',
    loadComponent: () =>
      import('./features/race-game/pages/race-game-page/race-game-page.component').then(
        (m) => m.RaceGamePageComponent,
      ),
  },
  ...(['tidy', 'pairs'] satisfies FamilyGameId[]).map((id) => ({
    path: games[id].path,
    title: games[id].name + ' — PamaPlay',
    data: { game: id },
    canActivate: [ageGuard(id)],
    canDeactivate: [leaveFamilyGame],
    loadComponent: () =>
      import('./features/family-games/family-game.page').then((m) => m.FamilyGamePage),
  })),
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
