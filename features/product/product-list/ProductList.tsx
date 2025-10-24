'use client';

import * as React from 'react';
import { ProductCard, ProductCardData } from '../product-card';
import { cn } from '@/lib/utils';

interface ProductListProps {
  products: ProductCardData[];
  maxItems?: number;
  className?: string;
  gridClassName?: string;
  onFavoriteClick?: (productId: string) => void;
  onCopyClick?: (productId: string) => void;
  favoriteIds?: string[];
}

export function ProductList({
  products,
  maxItems,
  className,
  gridClassName,
  onFavoriteClick,
  onCopyClick,
  favoriteIds = [],
}: ProductListProps) {
  const displayProducts = maxItems ? products.slice(0, maxItems) : products;

  return (
    <div className={cn('w-full', className)}>
      <div
        className={cn(
          'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6',
          gridClassName
        )}
      >
        {displayProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onFavoriteClick={onFavoriteClick}
            onCopyClick={onCopyClick}
            isFavorite={favoriteIds.includes(product.id)}
          />
        ))}
      </div>
    </div>
  );
}

