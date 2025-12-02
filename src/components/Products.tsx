import { Fragment, useState } from 'react';

import { useProduct, useProducts } from '../queries/productQueries';

export default function Products() {
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null);

  const productsQuery = useProducts();
  const productQuery = useProduct(selectedProductId);

  let buttonLabel = 'Load More';
  if (productsQuery.isFetchingNextPage) {
    buttonLabel = 'Loading more...';
  } else if (!productsQuery.hasNextPage) {
    buttonLabel = 'Nothing more to load';
  }

  /*  Infinite scroll version (use instead of the "Load More" button)
  const loadMoreRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const target = loadMoreRef.current;
    if (!target) return;

    if (!productsQuery.hasNextPage || productsQuery.isError) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (
          entry.isIntersecting &&
          productsQuery.hasNextPage &&
          !productsQuery.isFetchingNextPage
        ) {
          productsQuery.fetchNextPage();
        }
      },
      {
        root: null,
        rootMargin: '50px',
        threshold: 0,
      },
    );

    observer.observe(target);

    return () => {
      observer.disconnect();
    };
  }, [
    productsQuery.hasNextPage,
    productsQuery.isFetchingNextPage,
    productsQuery.isError,
    productsQuery.fetchNextPage,
  ]);
  */

  return (
    <div className="space-y-4 px-4 py-2">
      <h4 className="text-xl font-semibold">Products</h4>
      <ul>
        {productsQuery.data?.pages.map((group, index) => (
          <Fragment key={index}>
            {group.map((product) => (
              <li key={product.id}>
                <button
                  className="cursor-pointer hover:underline"
                  onClick={() => setSelectedProductId(product.id)}
                >
                  {product.name}
                </button>
              </li>
            ))}
          </Fragment>
        ))}
      </ul>

      {/* Infinite scroll version (use instead of the "Load More" button)
      <div ref={loadMoreRef} className="h-10">
        {productsQuery.isFetchingNextPage && <span>Loading more...</span>}
        {!productsQuery.hasNextPage && <span>No more products</span>}
      </div> */}

      <div>
        <button
          onClick={() => productsQuery.fetchNextPage()}
          className="cursor-pointer rounded-md bg-teal-600 px-2 py-1 text-white hover:bg-teal-700 focus:ring-2 focus:ring-teal-400 focus:ring-offset-1 focus:outline-none disabled:cursor-not-allowed disabled:bg-gray-400"
          disabled={
            !productsQuery.hasNextPage ||
            productsQuery.isFetchingNextPage ||
            productsQuery.isFetchNextPageError
          }
        >
          {buttonLabel}
        </button>
      </div>
      <div>Selected products: {JSON.stringify(productQuery.data)}</div>
    </div>
  );
}
