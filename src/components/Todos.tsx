import { useForm, type SubmitHandler } from 'react-hook-form';

import {
  useCreateTodo,
  useDeleteTodo,
  useTodos,
  useTodosIds,
  useUpdateTodo,
} from '../queries/todoQueries';
import type { Todo } from '../types/todo';

export default function Todos() {
  const todosIdsQuery = useTodosIds();
  const todosQueries = useTodos(todosIdsQuery.data);

  const createTodoMutation = useCreateTodo();
  const updateTodoMutation = useUpdateTodo();
  const deleteTodoMutation = useDeleteTodo();

  const { register, handleSubmit } = useForm<Todo>();

  const handleCreatetodoSubmit: SubmitHandler<Todo> = (data) => {
    createTodoMutation.mutate(data);
  };

  const handleMarkAsDoneSubmit = (data: Todo | undefined) => {
    if (data) {
      updateTodoMutation.mutate({ ...data, checked: true });
    }
  };

  const handleDeleteTodo = (id: number) => {
    deleteTodoMutation.mutate(id);
  };

  const isTodosLoading = todosQueries.some((q) => q.isPending);
  const isTodosError = todosQueries.some((q) => q.isError);

  if (isTodosLoading) {
    return <div>Loading todos...</div>;
  }

  if (isTodosError) {
    return <div>Failed to load todos.</div>;
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="px-4 py-2">
        <form onSubmit={handleSubmit(handleCreatetodoSubmit)} className="space-y-4">
          <h4 className="text-xl font-semibold">New todo:</h4>
          <div className="flex flex-col gap-2">
            <label htmlFor="title">Title</label>
            <input
              id="title"
              type="text"
              placeholder="TItle"
              {...register('title')}
              className="w-full rounded-md border border-gray-300 px-3 py-2 placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="title">Description</label>
            <input
              id="description"
              type="text"
              placeholder="Description"
              {...register('description')}
              className="w-full rounded-md border border-gray-300 px-3 py-2 placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
          <div>
            <button
              type="submit"
              disabled={createTodoMutation.isPending}
              className="cursor-pointer rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 focus:ring-2 focus:ring-blue-400 focus:ring-offset-1 focus:outline-none disabled:cursor-not-allowed disabled:bg-gray-400"
            >
              {createTodoMutation.isPending ? 'Creating...' : 'Create todo'}
            </button>
          </div>
        </form>
      </div>

      <div className="space-y-4 px-4 py-2">
        <h4 className="text-xl font-semibold">Todo list</h4>
        <ul className="space-y-4">
          {todosQueries
            .filter((q) => q.data)
            .map(({ data }) => {
              if (!data) return null;
              return (
                <li key={data.id}>
                  <div>Id: {data.id}</div>
                  <div className="flex items-center gap-2">
                    <span>
                      <strong>Title:</strong> {data.title}
                    </span>
                    <span>
                      <strong>Description:</strong> {data.description}
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <button
                      className="cursor-pointer rounded-md bg-cyan-600 px-2 py-1 text-white hover:bg-cyan-700 focus:ring-2 focus:ring-cyan-400 focus:ring-offset-1 focus:outline-none disabled:cursor-not-allowed disabled:bg-gray-400"
                      onClick={() => handleMarkAsDoneSubmit(data)}
                      disabled={data?.checked}
                    >
                      {data?.checked ? 'Done' : 'Mark as done'}
                    </button>
                    <button
                      className="cursor-pointer rounded-md bg-rose-400 px-2 py-1 text-white hover:bg-rose-500 focus:ring-2 focus:ring-rose-200 focus:ring-offset-1 focus:outline-none disabled:cursor-not-allowed disabled:bg-gray-400"
                      onClick={() => handleDeleteTodo(data.id!)}
                    >
                      Delete
                    </button>
                  </div>
                </li>
              );
            })}
        </ul>
      </div>
    </div>
  );
}
