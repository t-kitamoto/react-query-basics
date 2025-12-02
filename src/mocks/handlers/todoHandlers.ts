import { http, HttpResponse } from 'msw';

import type { Todo } from '../../types/todo';
import { todos } from '../data/todos';

export const todoHandlers = [
  // GET /todos - Fetch all todos
  http.get('/todos', () => {
    return HttpResponse.json(todos);
  }),

  // GET /todos/:id - Fetch todo by ID
  http.get('/todos/:id', ({ params }) => {
    const id = Number(params.id);
    const todo = todos.find((t) => t.id === id);
    if (!todo) {
      return HttpResponse.json({ message: `Todo with id ${id} not found` }, { status: 404 });
    }
    return HttpResponse.json(todo, { status: 200 });
  }),

  // POST /todos - Create new todo
  http.post('/todos', async ({ request }) => {
    const body = (await request.json()) as Todo;
    const newTodo: Todo = {
      ...body,
      id: (todos.at(-1)?.id ?? 0) + 1,
    };
    todos.push(newTodo);
    return HttpResponse.json(newTodo, { status: 201 });
  }),

  // PUT /todos/:id - Update todo
  http.put('/todos/:id', async ({ params, request }) => {
    const id = Number(params.id);
    const updatedData = (await request.json()) as Todo;
    const index = todos.findIndex((t) => t.id === id);
    if (index === -1) {
      return HttpResponse.json({ message: `Todo with id ${id} not found` }, { status: 404 });
    }
    todos[index] = { ...todos[index], ...updatedData };
    return HttpResponse.json(todos[index], { status: 200 });
  }),

  // DELETE /todos/:id - Delete a todo
  http.delete('/todos/:id', ({ params }) => {
    const id = Number(params.id);
    const index = todos.findIndex((t) => t.id === id);
    if (index === -1) {
      return HttpResponse.json({ message: `Todo with id ${id} not found` }, { status: 404 });
    }
    todos.splice(index, 1);
    return HttpResponse.json(null, { status: 204 });
  }),
];
