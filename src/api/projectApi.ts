import { type Project } from '../types/project';
import { api } from './axios';

export const getProjects = async (page = 1) => {
  const res = await api.get<Project[]>('/projects', {
    params: {
      _page: page,
      _limit: 3,
    },
  });
  return res.data;
};
