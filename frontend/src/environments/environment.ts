import { AppEnvironment } from './environment.model';

export const environment: AppEnvironment = {
  production: true,
  dataMode: 'local',
  apiBaseUrl: '/api/v1',
  signalRHubUrl: '/hubs/race',
};
