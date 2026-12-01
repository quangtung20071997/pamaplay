import { provideHttpClient } from '@angular/common/http';
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { environment } from '../environments/environment';
import { HttpProgressRepository } from './core/repositories/http/http-progress.repository';
import { HttpRewardRepository } from './core/repositories/http/http-reward.repository';
import { LocalProgressRepository } from './core/repositories/local/local-progress.repository';
import { LocalRewardRepository } from './core/repositories/local/local-reward.repository';
import { ProgressRepository } from './core/repositories/progress.repository';
import { RewardRepository } from './core/repositories/reward.repository';
import { routes } from './app.routes';

const useApi = environment.dataMode === 'api';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(),
    {
      provide: ProgressRepository,
      useClass: useApi ? HttpProgressRepository : LocalProgressRepository,
    },
    {
      provide: RewardRepository,
      useClass: useApi ? HttpRewardRepository : LocalRewardRepository,
    },
  ],
};
