export interface AppEnvironment {
  readonly production: boolean;
  readonly dataMode: 'local' | 'api';
  readonly apiBaseUrl: string;
  readonly signalRHubUrl: string;
}

export const environment: AppEnvironment = {
  production: true,
  dataMode: 'local',
  apiBaseUrl: '/api/v1',
  signalRHubUrl: '/hubs/race',
};
