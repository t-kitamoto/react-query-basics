import { http, HttpResponse } from 'msw';

import type { Product } from '../../types/product';
import { products } from '../data/products';

export const productHandlers = [
  // GET /products?_page=1&_limit=3
  http.get('/products', ({ request }) => {
    const url = new URL(request.url);

    const page = Number(url.searchParams.get('_page') ?? '1');
    const limit = Number(url.searchParams.get('_limit') ?? '3');

    const start = (page - 1) * limit;
    const end = start + limit;

    const pageItems: Product[] = products.slice(start, end);

    return HttpResponse.json(pageItems, { status: 200 });
  }),

  // GET /products/id
  http.get('/products/:id', ({ params }) => {
    const id = Number(params.id);
    const product = products.find((p) => p.id === id);

    if (!product) {
      return HttpResponse.json({ message: `Product with id ${id} not found` }, { status: 404 });
    }

    return HttpResponse.json(product, { status: 200 });
  }),
];
