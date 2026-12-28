import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Todo } from '../models/todo.model';

/**
 * Deliberately NOT `providedIn: 'root'`: this service is instead listed in
 * each <app-todo>'s own `providers` array (see TodoWidget). That makes
 * every <app-todo> instance get its OWN TodoService — its own isolated
 * todo list — instead of one single list shared app-wide. This is exactly
 * what the WeekTodo exercise needs: 7 independent todo lists side by side.
 */
@Injectable()
export class TodoService {
  private readonly todosSubject = new BehaviorSubject<Todo[]>([]);
  readonly todos$ = this.todosSubject.asObservable();

  private nextId = 1;

  log(): void {
    console.log('Todos:', this.todosSubject.value);
  }

  add(name: string, content: string): void {
    const todo: Todo = { id: this.nextId++, name, content };
    this.todosSubject.next([...this.todosSubject.value, todo]);
    this.log();
  }

  getAll(): Todo[] {
    return this.todosSubject.value;
  }

  remove(id: number): void {
    this.todosSubject.next(this.todosSubject.value.filter((todo) => todo.id !== id));
  }
}
