import { useState } from 'react';

import { useProjects } from '../queries/projectQueries';

export default function Projects() {
  const [page, setPage] = useState(1);

  const { data, isPending, error, isError, isPlaceholderData, isFetching } = useProjects(page);

  return (
    <div className="space-y-4 px-4 py-2">
      <h4 className="text-xl font-semibold">Projects</h4>

      {isPending && <div>Loading...</div>}
      {isError && <div>Error: {error.message}</div>}
      {data && (
        <div>
          {data.map((project) => (
            <p key={project.id}>{project.name}</p>
          ))}
        </div>
      )}
      <div>Current page: {page}</div>
      <div className="flex items-center gap-2">
        <button
          onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
          className="cursor-pointer rounded-md bg-teal-600 px-2 py-1 text-white hover:bg-teal-700 focus:ring-2 focus:ring-teal-400 focus:ring-offset-1 focus:outline-none disabled:cursor-not-allowed disabled:bg-gray-400"
        >
          Previous Page
        </button>
        <button
          onClick={() => {
            if (!isPlaceholderData) {
              setPage((prev) => prev + 1);
            }
          }}
          className="cursor-pointer rounded-md bg-teal-600 px-2 py-1 text-white hover:bg-teal-700 focus:ring-2 focus:ring-teal-400 focus:ring-offset-1 focus:outline-none disabled:cursor-not-allowed disabled:bg-gray-400"
          disabled={isPlaceholderData}
        >
          Next Page
        </button>
      </div>
      {isFetching ? <span>Loading...</span> : null}
    </div>
  );
}
