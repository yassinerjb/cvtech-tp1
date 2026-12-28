import { Component } from '@angular/core';
import { TodoWidget } from '../todo/todo';

const DAYS = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];

@Component({
  selector: 'app-week-todo',
  imports: [TodoWidget],
  templateUrl: './week-todo.html',
  styleUrl: './week-todo.css',
})
export class WeekTodo {
  readonly days = DAYS;
}
