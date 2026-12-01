export interface AppEnvironment {
  readonly production: boolean;
  readonly dataMode: 'local' | 'api';
  readonly apiBaseUrl: string;
  readonly signalRHubUrl: string;
}
