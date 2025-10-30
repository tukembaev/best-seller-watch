'use client';

import * as React from 'react';
import Image from 'next/image';
import { Heart, Copy, Star, ShoppingCart, Lock, Truck, AlertCircle, Info, MapPin } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { useCart } from '@/lib/cart-context';
import { useCurrentCountry, usePriceMasking, useLocation } from '@/lib/location-context';
import { getRegionalPrice, formatPrice } from '@/lib/pricing-service';
import { RegionalPrice } from '@/types/pricing';

export interface ProductCardData {
  id: string;
  name: string;
  description: string;
  price: number; // Base price - will be replaced by regional price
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
  
  // Regional pricing
  const currentCountry = useCurrentCountry();
  const { isGeolocationDenied, retryDetection } = useLocation();
  const [regionalPrice, setRegionalPrice] = React.useState<RegionalPrice | null>(null);
  const [isLoadingPrice, setIsLoadingPrice] = React.useState(true);

  // Fetch regional price when country changes
  React.useEffect(() => {
    if (!currentCountry) {
      setIsLoadingPrice(false);
      return;
    }

    setIsLoadingPrice(true);
    
    getRegionalPrice(product.id, currentCountry.code)
      .then((price) => {
        setRegionalPrice(price);
      })
      .catch((error) => {
        console.error('Failed to fetch regional price:', error);
        setRegionalPrice(null);
      })
      .finally(() => {
        setIsLoadingPrice(false);
      });
  }, [currentCountry, product.id]);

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
    
    // Use regional price if available
    const priceToUse = regionalPrice?.available
      ? regionalPrice.price
      : product.price;
    
    addItem({
      id: product.id,
      productId: product.id,
      name: product.name,
      price: priceToUse,
      image: product.images[0],
    });
  };
  
  const handleRetryLocation = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsLoadingPrice(true);
    await retryDetection();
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
        'group relative overflow-hidden rounded-xl border-2 border-beige-border transition-all duration-500 cursor-pointer',
        'hover:shadow-lg hover:border-beige-300',
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Badge and Favorite */}
      <div className="absolute top-4 left-4 right-4 z-10 flex items-start justify-between">
        {badgeConfig && (
          <Badge className={cn('px-3 py-1.5 font-semibold shadow-lg border border-beige-300', badgeConfig.className)}>
            <span className="mr-1">{badgeConfig.icon}</span>
            {badgeConfig.label}
          </Badge>
        )}
        <Button
          size="icon"
          variant="ghost"
          className={cn(
            'h-10 w-10 rounded-full bg-white/90 backdrop-blur-sm shadow-lg transition-all duration-200 border border-beige-200',
            'hover:bg-beige-50 hover:scale-110 hover:border-beige-300',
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

      {/* Product Image with Beige Frame */}
      <div className="relative aspect-square bg-gradient-to-br from-beige-50 to-beige-100 dark:from-gray-900 dark:to-gray-800 overflow-hidden border-b-2 border-beige-border">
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
          <TooltipProvider>
            <div className="flex items-end justify-between">
              <div className="space-y-1 flex-1">
                {/* Loading state */}
                {isLoadingPrice && (
                  <div className="space-y-2">
                    <div className="h-8 bg-muted animate-pulse rounded w-24" />
                    <div className="h-4 bg-muted animate-pulse rounded w-16" />
                  </div>
                )}

                {/* Geolocation Denied - Show soft message with retry button */}
                {!isLoadingPrice && isGeolocationDenied && (
                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <MapPin className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-muted-foreground">
                          Enable location to see prices
                        </p>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <button className="flex items-center gap-1 text-xs text-blue-600 dark:text-blue-400 hover:underline mt-1">
                              <Info className="h-3 w-3" />
                              Why can't I see prices?
                            </button>
                          </TooltipTrigger>
                          <TooltipContent className="max-w-[280px]">
                            <p className="text-sm">
                              We need your location to show accurate prices and shipping options for your region.
                              Click the button below to grant location access.
                            </p>
                          </TooltipContent>
                        </Tooltip>
                      </div>
                    </div>
                    <Button
                      onClick={handleRetryLocation}
                      size="sm"
                      variant="outline"
                      className="w-full gap-2 text-xs"
                    >
                      <MapPin className="h-3 w-3" />
                      Enable Location Access
                    </Button>
                  </div>
                )}

                {/* Price Display - when location is available */}
                {!isLoadingPrice && !isGeolocationDenied && regionalPrice && (
                  <>
                    {regionalPrice.available ? (
                      <>
                        <div className="flex items-baseline gap-2 flex-wrap">
                          <span className="text-2xl font-bold text-beige-600">
                            {formatPrice(
                              regionalPrice.price,
                              regionalPrice.currencySymbol,
                              regionalPrice.currency
                            )}
                          </span>
                          {regionalPrice.originalPrice && (
                            <span className="text-sm text-muted-foreground line-through">
                              {formatPrice(
                                regionalPrice.originalPrice,
                                regionalPrice.currencySymbol,
                                regionalPrice.currency
                              )}
                            </span>
                          )}
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {regionalPrice.discount && (
                            <Badge className="bg-beige text-beige-contrast text-xs font-semibold px-2 py-0.5">
                              {regionalPrice.discount}% OFF
                            </Badge>
                          )}
                          {/* Free Shipping Badge - Always shown */}
                          <Badge className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 text-xs font-semibold px-2 py-0.5 border border-green-300 dark:border-green-700">
                            <Truck className="h-3 w-3 mr-1" />
                            Free Shipping
                          </Badge>
                        </div>
                      </>
                    ) : (
                      <>
                        {/* Product Unavailable in Region */}
                        <div className="space-y-2">
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <div className="flex items-center gap-2 text-muted-foreground cursor-help">
                                <AlertCircle className="h-5 w-5" />
                                <span className="text-sm font-semibold">
                                  Price Unavailable
                                </span>
                                <Info className="h-4 w-4" />
                              </div>
                            </TooltipTrigger>
                            <TooltipContent className="max-w-[280px]">
                              <p className="text-sm font-semibold mb-1">No set price for your region</p>
                              <p className="text-sm">
                                Place an order and we'll contact you with a calculated price for your location.
                                Our team will provide the best available pricing and shipping options.
                              </p>
                            </TooltipContent>
                          </Tooltip>
                        </div>
                      </>
                    )}
                  </>
                )}

                {/* No country detected */}
                {!isLoadingPrice && !isGeolocationDenied && !regionalPrice && (
                  <div className="text-sm text-muted-foreground">
                    Price loading...
                  </div>
                )}
              </div>

            
            </div>

            {/* Add to Cart Button */}
            {showAddToCart && (
              <Button
                onClick={handleAddToCart}
                disabled={isGeolocationDenied || !regionalPrice?.available}
                className="w-full gap-2 font-semibold transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                size="lg"
              >
                <ShoppingCart className="h-4 w-4" />
                {isGeolocationDenied
                  ? 'Enable Location'
                  : !regionalPrice?.available
                  ? 'Request Quote'
                  : 'Add to Cart'}
              </Button>
            )}
          </TooltipProvider>
        </div>
      </div>
    </Card>
  );
}

