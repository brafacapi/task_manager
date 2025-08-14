import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { importProvidersFrom } from '@angular/core';
import { provideStore } from '@ngrx/store';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { TranslateModule, TranslateLoader } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { HttpClient } from '@angular/common/http';

import { AppComponent } from './app/app.component';
import { taskReducer } from './app/store/task.reducer';
import { APP_CONFIG } from './app/config/app.config'; // Cambiado: importar APP_CONFIG_VALUE
import { BaseLogger } from './app/services/logger/base-logger.service';
import { ConsoleLogger } from './app/services/logger/console-logger.service';
import { EnhancedLogger } from './app/services/logger/enhanced-logger.service';
import { NotificationService } from './app/services/notification/notification.service';
import { EnhancedNotificationService } from './app/services/notification/enhanced-notification.service';
import { routes } from './app/app.routes';
import { APP_CONFIG_VALUE } from './app/app.config';

export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader();
}

bootstrapApplication(AppComponent, {
  providers: [
    provideHttpClient(),
    provideRouter(routes),
    provideStore({ tasks: taskReducer }),
    provideStoreDevtools({ 
      maxAge: 25,
      logOnly: false
    }),
    importProvidersFrom(
      TranslateModule.forRoot({
        loader: {
          provide: TranslateLoader,
          useFactory: HttpLoaderFactory,
          deps: [HttpClient]
        },
        defaultLanguage: 'es'
      })
    ),
    // Cambiado: usar APP_CONFIG_VALUE en lugar de appConfig
    { provide: APP_CONFIG, useValue: APP_CONFIG_VALUE },
    //{ provide: APP_CONFIG, useValue: appConfig  },
    { provide: BaseLogger, useClass: EnhancedLogger },
    { provide: NotificationService, useClass: NotificationService },
    { provide: EnhancedNotificationService, useClass: EnhancedNotificationService }
  ]
}).catch(err => console.error(err));