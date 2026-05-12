import { ApplicationConfig } from '@angular/core';
import { provideHttpClient, withFetch } from '@angular/common/http'; // 1. Add withFetch here

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(withFetch()) // 2. Call it inside provideHttpClient
  ]
};