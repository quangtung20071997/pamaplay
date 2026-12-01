import { AppEnvironment } from './environment.model';

export const environment: AppEnvironment = {
  production: false,
  dataMode: 'local',
  apiBaseUrl: 'http://localhost:5050/api/v1',
  signalRHubUrl: 'http://localhost:5050/hubs/race',
};
