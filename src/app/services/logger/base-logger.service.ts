import { Injectable } from '@angular/core';
import { ILogger } from '../../interfaces/logger';

@Injectable({
  providedIn: 'root'
})
@Injectable()
export abstract class BaseLogger implements ILogger {
  abstract log(message: string): void;
  abstract error(message: string): void;
}
