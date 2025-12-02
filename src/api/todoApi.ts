import type { Todo } from '../types/todo';
import { api } from './axios';

export const getTodosIds = async () => {
  const res = await api.get<Todo[]>('/todos');
  return res.data.map((todo) => todo.id);
};

export const getTodo = async (id: number) => {
  const res = await api.get<Todo>(`/todos/${id}`);
  return res.data;
};

export const createTodo = async (data: Todo) => {
  const res = await api.post('/todos', data);
  return res.data;
};

export const updateTodo = async (data: Todo) => {
  const res = await api.put(`/todos/${data.id}`, data);
  return res.data;
};

export const deleteTodo = async (id: number) => {
  const res = await api.delete(`todos/${id}`);
  return res.data;
};
