import { Injectable } from '@angular/core';
import { BaseLogger } from './base-logger.service';

@Injectable()
export class EnhancedLogger extends BaseLogger {
  log(message: string): void {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] [LOG]: ${message}`);
  }

  error(message: string): void {
    const timestamp = new Date().toISOString();
    console.error(`[${timestamp}] [ERROR]: ${message}`);
  }
}
