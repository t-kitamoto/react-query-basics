import type { Product } from '../types/product';
import { api } from './axios';

export const getProducts = async ({ pageParam }: { pageParam: number }) => {
  const res = await api.get<Product[]>('/products', {
    params: {
      _page: pageParam,
      _limit: 3,
    },
  });
  return res.data;
};

export const getProduct = async (id: number) => {
  const res = await api.get<Product>(`products/${id}`);
  return res.data;
};
