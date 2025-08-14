import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router } from 'express';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { NotificationService } from '../../services/notification/notification.service';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslateModule],
  template: `
    <div class="login-container">
      <h2>{{ 'LOGIN_TITLE' | translate }}</h2>
      <form (ngSubmit)="onLogin()">
        <div class="form-group">
          <label>{{ 'EMAIL' | translate }}:</label>
          <input type="email" [(ngModel)]="email" name="email" required>
        </div>
        <div class="form-group">
          <label>{{ 'PASSWORD' | translate }}:</label>
          <input type="password" [(ngModel)]="password" name="password" required>
        </div>
        <button type="submit" class="btn btn-primary">
          {{ 'LOGIN_BUTTON' | translate }}
        </button>
      </form>
      <p class="hint">Hint: admin_example.com / password</p>
    </div>
  `,
  styles: [`
    .login-container {
      max-width: 400px;
      margin: 50px auto;
      padding: 30px;
      border: 1px solid #ddd;
      border-radius: 8px;
      background: white;
    }
    .form-group {
      margin-bottom: 15px;
    }
    label {
      display: block;
      margin-bottom: 5px;
      font-weight: bold;
    }
    input {
      width: 100%;
      padding: 10px;
      border: 1px solid #ddd;
      border-radius: 4px;
    }
    .btn {
      width: 100%;
      padding: 12px;
      background: #007bff;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }
    .hint {
      margin-top: 15px;
      text-align: center;
      color: #666;
      font-size: 14px;
    }
  `]
})
export class LoginComponent {
  private authService = inject(AuthService);
  private router = inject(Router);
  private notificationService = inject(NotificationService);

  email = '';
  password = '';

  onLogin() {
    if (this.authService.login(this.email, this.password)) {
      this.notificationService.showNotification('Login successful!');
      this.router.navigate(['/dashboard']);
    } else {
      this.notificationService.showNotification('Invalid credentials!');
    }
  }
}
