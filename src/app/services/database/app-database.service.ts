import Dexie, { Table } from 'dexie';
import { Injectable } from '@angular/core';
import { Task } from '../../interfaces/task';

@Injectable({
  providedIn: 'root'
})
export class AppDatabase extends Dexie {
  tasks!: Table<Task>;

  constructor() {
    super('AppDatabase');
    this.version(1).stores({
      tasks: '++id, title, description, completed, createdAt'
    });
  }

  async addTask(task: Omit<Task, 'id'>): Promise<number> {
    return await this.tasks.add(task);
  }

  async getAllTasks(): Promise<Task[]> {
    return await this.tasks.toArray();
  }

  async updateTask(id: number, updates: Partial<Task>): Promise<number> {
    return await this.tasks.update(id, updates);
  }

  async deleteTask(id: number): Promise<void> {
    await this.tasks.delete(id);
  }
}
