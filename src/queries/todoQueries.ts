import { useMutation, useQueries, useQuery, useQueryClient } from '@tanstack/react-query';

import { createTodo, deleteTodo, getTodo, getTodosIds, updateTodo } from '../api/todoApi';
import type { Todo } from '../types/todo';

// ==========================
// Query
// ==========================

export function useTodosIds() {
  return useQuery({
    queryKey: ['todos'],
    queryFn: getTodosIds,
  });
}

export function useTodos(ids: (number | undefined)[] | undefined) {
  return useQueries({
    queries: (ids ?? []).map((id) => {
      return {
        queryKey: ['todo', { id }],
        queryFn: () => getTodo(id!),
      };
    }),
  });
}

// ==========================
// Mutation
// ==========================

export function useCreateTodo() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Todo) => createTodo(data),

    onSuccess: async () => {
      console.log('success');
      await queryClient.invalidateQueries({ queryKey: ['todos'] });
    },

    onError: (error) => {
      console.log('error', error);
    },
  });
}

export function useUpdateTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Todo) => updateTodo(data),

    onSuccess: async (_, variables) => {
      await queryClient.invalidateQueries({ queryKey: ['todos'] });
      await queryClient.invalidateQueries({
        queryKey: ['todo', { id: variables.id }],
      });
    },

    onError: (error) => {
      console.log('update error', error);
    },
  });
}

export function useDeleteTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => deleteTodo(id),

    onSuccess: async () => {
      console.log('deleted successfully');
      await queryClient.invalidateQueries({ queryKey: ['todos'] });
    },

    onError: (error) => {
      console.log('delete error', error);
    },
  });
}
