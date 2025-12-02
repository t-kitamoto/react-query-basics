import { delay, http } from 'msw';

import { productHandlers } from './productHandlers';
import { projectHandlers } from './projectHandler';
import { todoHandlers } from './todoHandlers';

export const handlers = [
  http.all('*', async () => {
    await delay(500);
  }),

  ...todoHandlers,
  ...projectHandlers,
  ...productHandlers,
];
