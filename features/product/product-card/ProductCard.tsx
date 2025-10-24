'use client';

import * as React from 'react';
import Image from 'next/image';
import { Heart, Copy, Star, ShoppingCart } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/lib/cart-context';

export interface ProductCardData {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  images: string[]; // Минимум 2 изображения
  rating: number;
  reviewCount: number;
  badge?: 'trending' | 'bestseller' | 'new-arrival';
}

interface ProductCardProps {
  product: ProductCardData;
  onFavoriteClick?: (productId: string) => void;
  onCopyClick?: (productId: string) => void;
  isFavorite?: boolean;
  className?: string;
  showAddToCart?: boolean;
}

export function ProductCard({
  product,
  onFavoriteClick,
  onCopyClick,
  isFavorite = false,
  className,
  showAddToCart = false,
}: ProductCardProps) {
  const [isHovered, setIsHovered] = React.useState(false);
  const [isFavoriteState, setIsFavoriteState] = React.useState(isFavorite);
  const { addItem } = useCart();

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsFavoriteState(!isFavoriteState);
    onFavoriteClick?.(product.id);
  };

  const handleCopyClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onCopyClick?.(product.id);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      id: product.id,
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
    });
  };

  const getBadgeConfig = (badge: ProductCardData['badge']) => {
    switch (badge) {
      case 'trending':
        return {
          icon: '🔥',
          label: 'Trending',
          className: 'bg-foreground/90 text-background',
        };
      case 'bestseller':
        return {
          icon: '⚡',
          label: 'Bestseller',
          className: 'bg-foreground/90 text-background',
        };
      case 'new-arrival':
        return {
          icon: '🌟',
          label: 'New Arrival',
          className: 'bg-foreground/90 text-background',
        };
      default:
        return null;
    }
  };

  const badgeConfig = product.badge ? getBadgeConfig(product.badge) : null;
  const currentImage = isHovered && product.images[1] ? product.images[1] : product.images[0];

  return (
    <Card
      className={cn(
        'group relative overflow-hidden rounded-xl border border-border/60 transition-all duration-500 cursor-pointer',
        'hover:shadow-lg',
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Badge and Favorite */}
      <div className="absolute top-4 left-4 right-4 z-10 flex items-start justify-between">
        {badgeConfig && (
          <Badge className={cn('px-3 py-1.5 font-semibold shadow-lg', badgeConfig.className)}>
            <span className="mr-1">{badgeConfig.icon}</span>
            {badgeConfig.label}
          </Badge>
        )}
        <Button
          size="icon"
          variant="ghost"
          className={cn(
            'h-10 w-10 rounded-full bg-white/90 backdrop-blur-sm shadow-lg transition-all duration-200',
            'hover:bg-white hover:scale-110',
            isFavoriteState && 'bg-red-50 hover:bg-red-100'
          )}
          onClick={handleFavoriteClick}
        >
          <Heart
            className={cn(
              'h-5 w-5 transition-all',
              isFavoriteState ? 'fill-red-500 text-red-500' : 'text-gray-600'
            )}
          />
        </Button>
      </div>

      {/* Product Image */}
      <div className="relative aspect-square bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 overflow-hidden">
        <Image
          src={currentImage}
          alt={product.name}
          fill
          className="object-cover transition-opacity duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>

      {/* Product Info */}
      <div className="p-5 space-y-3">
        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            <span className="text-sm font-semibold text-foreground">
              {product.rating.toFixed(1)}
            </span>
          </div>
          <span className="text-sm text-muted-foreground">| {product.reviewCount}</span>
        </div>

        {/* Product Name */}
        <h3 className="font-bold text-lg text-foreground leading-tight line-clamp-1 group-hover:text-primary transition-colors">
          {product.name}
        </h3>

        {/* Product Description */}
        <p className="text-sm text-muted-foreground line-clamp-1">
          {product.description}
        </p>

        {/* Price and Action Buttons */}
        <div className="space-y-3 pt-2">
          <div className="flex items-end justify-between">
            <div className="space-y-1">
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-foreground">
                  ${product.price}
                </span>
                {product.originalPrice && (
                  <span className="text-sm text-muted-foreground line-through">
                    ${product.originalPrice}
                  </span>
                )}
              </div>
              {product.discount && (
                <span className="text-sm font-semibold text-green-600 dark:text-green-400">
                  ({product.discount}% OFF)
                </span>
              )}
            </div>

            <Button
              size="icon"
              variant="outline"
              className="h-10 w-10 rounded-lg border-2 transition-all hover:scale-110 hover:bg-primary hover:text-primary-foreground"
              onClick={handleCopyClick}
            >
              <Copy className="h-4 w-4" />
            </Button>
          </div>

          {/* Add to Cart Button */}
          {showAddToCart && (
            <Button
              onClick={handleAddToCart}
              className="w-full gap-2 font-semibold transition-all hover:scale-105"
              size="lg"
            >
              <ShoppingCart className="h-4 w-4" />
              Add to Cart
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}

