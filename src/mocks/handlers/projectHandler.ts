import { http, HttpResponse } from 'msw';

import type { Project } from '../../types/project';
import { projects } from '../data/projects';

export const projectHandlers = [
  // GET /projects?_page=1&_limit=3
  http.get('/projects', ({ request }) => {
    const url = new URL(request.url);

    const page = Number(url.searchParams.get('_page') ?? '1');
    const limit = Number(url.searchParams.get('_limit') ?? '3');

    const start = (page - 1) * limit;
    const end = start + limit;

    const pageItems: Project[] = projects.slice(start, end);

    return HttpResponse.json(pageItems, { status: 200 });
  }),
];
