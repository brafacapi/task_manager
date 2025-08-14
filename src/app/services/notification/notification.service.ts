import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  showNotification(message: string): void {
    console.log(`Notification: ${message}`);
    // Aquí podrías implementar toasts, snackbars, etc.
  }
}
