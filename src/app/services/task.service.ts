import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable, tap } from 'rxjs';
import { APP_CONFIG } from '../app.config';
import { Task } from '../interfaces/task';
import { AppDatabase } from './database/app-database.service';
import { BaseLogger } from './logger/base-logger.service';
import * as TaskActions from '../store/task.actions';
@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private http = inject(HttpClient);
  private store = inject(Store);
  private database = inject(AppDatabase);
  private config = inject(APP_CONFIG);
  private logger = inject(BaseLogger);

  constructor() {}

  getTasks(): Observable<Task[]> {
    this.logger.log('Fetching tasks from API');
    return this.http.get<Task[]>(`${this.config.apiUrl}/tasks`);
  }

  addTask(task: Omit<Task, 'id'>): Observable<Task> {
    this.logger.log(`Adding new task: ${task.title}`);
    
    return this.http.post<Task>(`${this.config.apiUrl}/tasks`, task).pipe(
      tap(async (newTask) => {
        // Notificar a Redux
        this.store.dispatch(TaskActions.addTaskSuccess({ task: newTask }));
        
        // Agregar a Dexie
        try {
          await this.database.addTask(newTask);
          this.logger.log(`Task added to local database: ${newTask.title}`);
        } catch (error) {
          this.logger.error(`Failed to add task to local database: ${error}`);
        }
      })
    );
  }

  async getTasksFromDatabase(): Promise<Task[]> {
    return await this.database.getAllTasks();
  }
}
