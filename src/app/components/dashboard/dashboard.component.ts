import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { TranslateModule } from '@ngx-translate/core';
import { Observable } from 'rxjs';
import { APP_CONFIG } from '../../app.config';
import { Task } from '../../interfaces/task';
import { BaseLogger } from '../../services/logger/base-logger.service';
import { TaskService } from '../../services/task.service';
import { AppState } from '../../store/app.state';
import * as TaskActions from '../../store/task.actions';





@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslateModule],
  template: `
    <div class="dashboard">
      <header>
        <h1>{{ 'DASHBOARD_TITLE' | translate }}</h1>
        <p>{{ 'APP_NAME' | translate }}: {{ config.appName }} v{{ config.version }}</p>
      </header>

      <div class="task-form">
        <h3>{{ 'ADD_NEW_TASK' | translate }}</h3>
        <form (ngSubmit)="addTask()">
          <input 
            type="text" 
            [(ngModel)]="newTask.title" 
            name="title"
            [placeholder]="'TASK_TITLE' | translate"
            required>
          <textarea 
            [(ngModel)]="newTask.description" 
            name="description"
            [placeholder]="'TASK_DESCRIPTION' | translate"
            required>
          </textarea>
          <button type="submit" class="btn btn-primary">
            {{ 'ADD_TASK' | translate }}
          </button>
        </form>
      </div>

      <div class="tasks-section">
        <h3>{{ 'TASKS_LIST' | translate }}</h3>
        <div class="loading" *ngIf="(tasks$ | async) === null">
          {{ 'LOADING' | translate }}...
        </div>
        <div class="task-list">
          <div 
            *ngFor="let task of tasks$ | async" 
            class="task-item"
            [class.completed]="task.completed">
            <h4>{{ task.title }}</h4>
            <p>{{ task.description }}</p>
            <small>{{ task.createdAt | date:'medium' }}</small>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard {
      max-width: 800px;
      margin: 0 auto;
      padding: 20px;
    }
    header {
      text-align: center;
      margin-bottom: 30px;
      padding-bottom: 20px;
      border-bottom: 2px solid #e0e0e0;
    }
    .task-form {
      background: #f9f9f9;
      padding: 20px;
      border-radius: 8px;
      margin-bottom: 30px;
    }
    .task-form input, .task-form textarea {
      width: 100%;
      padding: 10px;
      margin-bottom: 10px;
      border: 1px solid #ddd;
      border-radius: 4px;
    }
    .task-list {
      display: grid;
      gap: 15px;
    }
    .task-item {
      background: white;
      padding: 20px;
      border-radius: 8px;
      border-left: 4px solid #007bff;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    .task-item.completed {
      opacity: 0.7;
      border-left-color: #28a745;
    }
    .btn {
      padding: 10px 20px;
      background: #007bff;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }
  `]
})
export class DashboardComponent implements OnInit {
  private store = inject(Store<AppState>);
  private taskService = inject(TaskService);
  private logger = inject(BaseLogger);
  protected config = inject(APP_CONFIG);

  tasks$: Observable<Task[]>;
  newTask: Omit<Task, 'id'> = {
    title: '',
    description: '',
    completed: false,
    createdAt: new Date()
  };

  constructor() {
    this.tasks$ = this.store.select(state => state.tasks.tasks);
  }

  ngOnInit() {
    this.logger.log('Dashboard component initialized');
    this.loadTasks();
  }

  loadTasks() {
    this.store.dispatch(TaskActions.loadTasks());
    this.taskService.getTasks().subscribe({
      next: (tasks) => {
        this.store.dispatch(TaskActions.loadTasksSuccess({ tasks }));
      },
      error: (error) => {
        this.store.dispatch(TaskActions.loadTasksFailure({ error: error.message }));
      }
    });
  }

  addTask() {
    if (this.newTask.title && this.newTask.description) {
      this.taskService.addTask({
        ...this.newTask,
        createdAt: new Date()
      }).subscribe({
        next: () => {
          this.newTask = {
            title: '',
            description: '',
            completed: false,
            createdAt: new Date()
          };
          this.logger.log('Task added successfully');
        },
        error: (error) => {
          this.logger.error(`Failed to add task: ${error.message}`);
        }
      });
    }
  }
}
