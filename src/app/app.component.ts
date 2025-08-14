import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { AuthService } from './services/auth.service';
import { APP_CONFIG } from '../app/app.config';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, TranslateModule],
  template: `
    <div class="app-container">
      <nav class="navbar" *ngIf="authService.isLoggedIn()">
        <div class="nav-content">
          <h1>{{ 'TITLE' | translate }}</h1>
          
          <div class="nav-actions">
            <!-- Selector de idioma -->
            <div class="language-selector">
              <label>{{ 'SELECT_LANGUAGE' | translate }}:</label>
              <select (change)="changeLanguage($event)" [value]="currentLanguage">
                <option value="es">🇪🇸 Español</option>
                <option value="en">🇺🇸 English</option>
              </select>
            </div>
            
            <div class="user-info">
              <span>{{ currentUser?.name }}</span>
              <button class="btn btn-outline" (click)="logout()">
                {{ 'LOGOUT' | translate }}
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main class="main-content">
        <router-outlet></router-outlet>
      </main>
      
      <footer *ngIf="authService.isLoggedIn()" class="footer">
        <p>{{ config.appName }} v{{ config.version }} - {{ 'POWERED_BY' | translate }} Angular</p>
      </footer>
    </div>
  `,
  styles: [`
    .app-container {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      background: #f5f5f5;
    }

    .navbar {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 15px 0;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }

    .nav-content {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .nav-content h1 {
      margin: 0;
      font-size: 1.5rem;
    }

    .nav-actions {
      display: flex;
      align-items: center;
      gap: 20px;
    }

    .language-selector {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .language-selector select {
      padding: 5px 10px;
      border: none;
      border-radius: 4px;
      background: rgba(255,255,255,0.9);
      cursor: pointer;
    }

    .user-info {
      display: flex;
      align-items: center;
      gap: 15px;
    }

    .btn {
      padding: 8px 16px;
      border-radius: 4px;
      cursor: pointer;
      font-size: 14px;
      transition: all 0.3s;
    }

    .btn-outline {
      background: transparent;
      color: white;
      border: 2px solid white;
    }

    .btn-outline:hover {
      background: white;
      color: #667eea;
    }

    .main-content {
      flex: 1;
      padding: 20px 0;
    }

    .footer {
      background: #333;
      color: white;
      text-align: center;
      padding: 15px;
      margin-top: auto;
    }

    @media (max-width: 768px) {
      .nav-content {
        flex-direction: column;
        gap: 15px;
      }
      
      .nav-actions {
        flex-direction: column;
        gap: 10px;
      }
    }
  `]
})
export class AppComponent implements OnInit {
  protected authService = inject(AuthService);
  protected config = inject(APP_CONFIG);
  private translate = inject(TranslateService);

  currentLanguage = 'es';
  currentUser = this.authService.getCurrentUser();

  ngOnInit() {
    this.translate.setDefaultLang('es');
    this.translate.use(this.currentLanguage);
    this.loadTranslationsFromAPI();
  }

  changeLanguage(event: any) {
    const language = event.target.value;
    this.currentLanguage = language;
    this.translate.use(language);
    this.loadTranslationsFromAPI();
  }

  logout() {
    this.authService.logout();
    window.location.reload();
  }

  private loadTranslationsFromAPI() {
    const translations = this.getTranslationsFromAPI(this.currentLanguage);
    this.translate.setTranslation(this.currentLanguage, translations, true);
  }

  private getTranslationsFromAPI(language: string): any {
    const apiTranslations = {
      'es': {
        'TITLE': 'Gestor de Tareas',
        'SELECT_LANGUAGE': 'Seleccionar idioma',
        'LOGIN_TITLE': 'Iniciar Sesión',
        'EMAIL': 'Correo Electrónico',
        'PASSWORD': 'Contraseña',
        'LOGIN_BUTTON': 'Ingresar',
        'DASHBOARD_TITLE': 'Panel de Control',
        'APP_NAME': 'Nombre de la App',
        'ADD_NEW_TASK': 'Agregar Nueva Tarea',
        'TASK_TITLE': 'Título de la tarea',
        'TASK_DESCRIPTION': 'Descripción de la tarea',
        'ADD_TASK': 'Agregar Tarea',
        'TASKS_LIST': 'Lista de Tareas',
        'LOADING': 'Cargando',
        'LOGOUT': 'Cerrar Sesión',
        'POWERED_BY': 'Desarrollado con'
      },
      'en': {
        'TITLE': 'Task Manager',
        'SELECT_LANGUAGE': 'Select Language',
        'LOGIN_TITLE': 'Login',
        'EMAIL': 'Email',
        'PASSWORD': 'Password',
        'LOGIN_BUTTON': 'Sign In',
        'DASHBOARD_TITLE': 'Dashboard',
        'APP_NAME': 'App Name',
        'ADD_NEW_TASK': 'Add New Task',
        'TASK_TITLE': 'Task title',
        'TASK_DESCRIPTION': 'Task description',
        'ADD_TASK': 'Add Task',
        'TASKS_LIST': 'Tasks List',
        'LOADING': 'Loading',
        'LOGOUT': 'Logout',
        'POWERED_BY': 'Powered by'
      }
    };

    return apiTranslations[language as keyof typeof apiTranslations] || apiTranslations['es'];
  }
}
