import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { filter, take, timeout } from 'rxjs/operators';
import { TodoWidget } from './todo';

describe('TodoWidget', () => {
  it('adds and removes a todo', async () => {
    const fixture = TestBed.createComponent(TodoWidget);
    const component = fixture.componentInstance;

    component.name = 'Courses';
    component.content = 'Acheter du pain';
    component.addTodo();

    const afterAdd = await firstValueFrom(
      component.todos$.pipe(
        filter((todos) => todos.length === 1),
        take(1),
        timeout(1000),
      ),
    );
    expect(afterAdd[0].name).toBe('Courses');

    component.removeTodo(afterAdd[0].id);

    const afterRemove = await firstValueFrom(
      component.todos$.pipe(
        filter((todos) => todos.length === 0),
        take(1),
        timeout(1000),
      ),
    );
    expect(afterRemove).toEqual([]);
  });

  it('gives every <app-todo> instance its OWN isolated list (component-level provider)', async () => {
    const fixtureA = TestBed.createComponent(TodoWidget);
    const fixtureB = TestBed.createComponent(TodoWidget);

    fixtureA.componentInstance.name = 'Only in A';
    fixtureA.componentInstance.addTodo();

    const todosA = await firstValueFrom(
      fixtureA.componentInstance.todos$.pipe(
        filter((todos) => todos.length === 1),
        take(1),
        timeout(1000),
      ),
    );
    const todosB = await firstValueFrom(
      fixtureB.componentInstance.todos$.pipe(take(1), timeout(1000)),
    );

    expect(todosA.length).toBe(1);
    expect(todosB.length).toBe(0); // la liste de B n'a PAS été affectée par A
  });
});
