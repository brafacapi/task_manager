import { Injectable } from '@angular/core';
import { NotificationService } from './notification.service';

@Injectable({
  providedIn: 'root'
})
@Injectable()
export class EnhancedNotificationService extends NotificationService {
  override showNotification(message: string): void {
    const timestamp = new Date().toLocaleTimeString();
    super.showNotification(`[${timestamp}] ${message}`);
  }
}
