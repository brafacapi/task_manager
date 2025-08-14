import { Injectable, signal } from '@angular/core';
import { User } from '../interfaces/user';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUser = signal<User | null>(null);
  private isAuthenticated = signal<boolean>(false);

  constructor() {
    // Simular usuario logueado
    this.login('admin@example.com', 'password');
  }

  login(email: string, password: string): boolean {
    // Simulación de login
    if (email === 'admin@example.com' && password === 'password') {
      const user: User = {
        id: 1,
        name: 'Admin User',
        email,
        isLoggedIn: true
      };
      this.currentUser.set(user);
      this.isAuthenticated.set(true);
      return true;
    }
    return false;
  }

  logout(): void {
    this.currentUser.set(null);
    this.isAuthenticated.set(false);
  }

  isLoggedIn(): boolean {
    return this.isAuthenticated();
  }

  getCurrentUser(): User | null {
    return this.currentUser();
  }
}
