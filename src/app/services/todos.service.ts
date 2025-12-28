import { effect, Injectable, signal } from '@angular/core';
import { Todo } from '../model/todo.model';

@Injectable({
  providedIn: 'root',
})
export class TodosService {

  private readonly _items = signal<Array<Todo>>([]);

  readonly items = this._items.asReadonly();

  constructor() {
    this._load();

    effect(() => {
      const items = this._items();
      localStorage.setItem('todos', JSON.stringify(items));
    });
  }
  
  add(title: string) {
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      title,
      completed: false
    };
    this._items.update((items) => [...items, newTodo]);
  }

  remove(id: string) {
    this._items.update((items) => items.filter((item) => item.id !== id));
  }

  toggle(id: string) {
    this._items.update((items) =>
      items.map((item) =>
        item.id === id ? { ...item, completed: !item.completed} : item
      )
    );
  }

  private _load() {
    const storedTodos = localStorage.getItem('todos');

    if (storedTodos) {
      this._items.set(JSON.parse(storedTodos));
    } else {
      this._items.set([
        { id: crypto.randomUUID(), title: 'Implementar App', completed: false },
        { id: crypto.randomUUID(), title: 'Estudar Angular avançado', completed: true },
        { id: crypto.randomUUID(), title: 'Revisar código do projeto', completed: false }
      ]);
    }

  }
}
