import { InjectionToken } from '@angular/core';
import { AppConfig } from '../interfaces/config';

// Token de inyección
export const APP_CONFIG = new InjectionToken<AppConfig>('app.config');

// Configuración de la aplicación
export const appConfig: AppConfig = {
  apiUrl: 'https://jsonplaceholder.typicode.com',
  appName: 'Task Manager',
  version: '1.0.0'
};