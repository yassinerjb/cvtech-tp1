import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AsyncPipe } from '@angular/common';
import { TodoService } from '../../core/services/todo';

@Component({
  selector: 'app-todo',
  imports: [FormsModule, AsyncPipe],
  templateUrl: './todo.html',
  styleUrl: './todo.css',
  // Giving this component its own TodoService instance (see TodoService's
  // doc comment) is what makes multiple <app-todo> independent of each other.
  providers: [TodoService],
})
export class TodoWidget {
  private readonly todoService = inject(TodoService);

  readonly todos$ = this.todoService.todos$;

  name = '';
  content = '';

  addTodo(): void {
    if (!this.name.trim()) {
      return;
    }
    this.todoService.add(this.name, this.content);
    this.name = '';
    this.content = '';
  }

  removeTodo(id: number): void {
    this.todoService.remove(id);
  }
}
