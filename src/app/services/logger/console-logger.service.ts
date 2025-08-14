import { Injectable } from '@angular/core';
import { BaseLogger } from './base-logger.service';

@Injectable()
export class ConsoleLogger extends BaseLogger {
  log(message: string): void {
    console.log(`[LOG]: ${message}`);
  }

  error(message: string): void {
    console.error(`[ERROR]: ${message}`);
  }
}