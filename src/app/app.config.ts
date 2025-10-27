import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import {  provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideTranslateService } from '@ngx-translate/core';
import { provideTranslateHttpLoader } from "@ngx-translate/http-loader";
import { authInterceptor } from './core';



const browserLang = navigator.language;
const defaultLang = 'en'; // Inglés como idioma de respaldo

// Determina el idioma a usar. Usa 'es' si el idioma del navegador empieza con 'es', de lo contrario usa el idioma de respaldo.
const userLang = browserLang.startsWith('es') ? 'es' : defaultLang;

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor])),
    provideTranslateService({
      loader: provideTranslateHttpLoader({
        prefix: '/assets/i18n/',
        suffix: '.json'
      }),
      fallbackLang: defaultLang,
      lang: userLang
    })
  ]
};
