// app.config.ts
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

export const appConfig = {
  providers: [
    provideRouter([]),
    provideHttpClient(),
  ],
};