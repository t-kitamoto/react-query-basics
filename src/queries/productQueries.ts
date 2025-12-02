import { useInfiniteQuery, useQuery, useQueryClient } from '@tanstack/react-query';

import { getProduct, getProducts } from '../api/productApi';
import type { Product } from '../types/product';

const LIMIT = 3;

export function useProducts() {
  return useInfiniteQuery({
    queryKey: ['products', { limit: LIMIT }],
    queryFn: ({ pageParam }) => getProducts({ pageParam }),
    initialPageParam: 1,
    getNextPageParam: (lastPage, _, lastPageParam) => {
      if (lastPage.length < LIMIT) {
        return undefined;
      }
      return lastPageParam + 1;
    },
    getPreviousPageParam: (_, __, firstPageParam) => {
      if (firstPageParam <= 1) {
        return undefined;
      }
      return firstPageParam - 1;
    },
  });
}

export function useProduct(id: number | null) {
  const queryClient = useQueryClient();

  return useQuery({
    queryKey: ['product', id],
    queryFn: () => getProduct(id!),
    enabled: !!id,

    placeholderData: () => {
      if (!id) return undefined;

      const infiniteCache = queryClient.getQueryData<{
        pages: Product[][];
        pageParams: unknown[];
      }>(['products']);

      if (!infiniteCache) return undefined;

      const allProducts = infiniteCache.pages.flatMap((page) => page);

      return allProducts.find((item) => item.id === id);
    },
  });
}
