'use client';

import * as React from 'react';
import { ProductList } from '@/features/product/product-list';
import { ProductCardData } from '@/features/product/product-card';
import { Sparkles } from 'lucide-react';
import { useTranslations } from 'next-intl';

// Mock data for new arrivals - использую изображения из папки watches
const newArrivalsProducts: ProductCardData[] = [
  {
    id: '1',
    name: 'Classic White Sneakers',
    description: 'Comfortable everyday wear',
    price: 29,
    originalPrice: 49,
    discount: 50,
    images: ['/watches/rolex.png', '/watches/omega.png'],
    rating: 4.5,
    reviewCount: 1200,
    badge: 'trending',
  },
  {
    id: '2',
    name: 'Urban Sport Jacket',
    description: 'Lightweight & water-resistant',
    price: 47,
    originalPrice: 70,
    discount: 33,
    images: ['/watches/omega.png', '/watches/patek1.png'],
    rating: 4.8,
    reviewCount: 850,
    badge: 'bestseller',
  },
  {
    id: '3',
    name: 'Casual Denim Shirt',
    description: '100% cotton comfort',
    price: 23,
    originalPrice: 35,
    discount: 33,
    images: ['/watches/patek1.png', '/watches/richard.png'],
    rating: 4.3,
    reviewCount: 620,
  },
  {
    id: '4',
    name: 'Premium Wool Sweater',
    description: 'Warm & stylish design',
    price: 52,
    originalPrice: 70,
    discount: 25,
    images: ['/watches/richard.png', '/watches/jacob.png'],
    rating: 4.6,
    reviewCount: 450,
    badge: 'new-arrival',
  },
  {
    id: '5',
    name: 'Leather Chelsea Boots',
    description: 'Genuine leather craftsmanship',
    price: 89,
    originalPrice: 120,
    discount: 26,
    images: ['/watches/jacob.png', '/watches/rollii.png'],
    rating: 4.7,
    reviewCount: 980,
    badge: 'trending',
  },
  {
    id: '6',
    name: 'Slim Fit Chinos',
    description: 'Perfect fit for any occasion',
    price: 39,
    originalPrice: 55,
    discount: 29,
    images: ['/watches/rollii.png', '/watches/rolex.png'],
    rating: 4.4,
    reviewCount: 730,
    badge: 'bestseller',
  },
  {
    id: '7',
    name: 'Designer Sunglasses',
    description: 'UV protection & style',
    price: 65,
    originalPrice: 95,
    discount: 32,
    images: ['/watches/rolex.png', '/watches/omega.png'],
    rating: 4.9,
    reviewCount: 1500,
    badge: 'new-arrival',
  },
  {
    id: '8',
    name: 'Canvas Backpack',
    description: 'Durable & spacious',
    price: 45,
    originalPrice: 60,
    discount: 25,
    images: ['/watches/omega.png', '/watches/patek1.png'],
    rating: 4.5,
    reviewCount: 890,
  },
];

export function NewArrivalsSection() {
  const t = useTranslations('home.newArrivals');

  const handleFavoriteClick = (productId: string) => {
    console.log('Favorite clicked:', productId);
    // TODO: Implement favorite functionality
  };

  const handleCopyClick = (productId: string) => {
    console.log('Copy clicked:', productId);
    // TODO: Implement copy/share functionality
  };

  return (
    <section className="relative w-full py-8 sm:py-12 lg:py-16 overflow-hidden bg-gradient-to-b from-background via-muted/10 to-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12 space-y-3 sm:space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20">
            <Sparkles className="w-4 h-4 text-purple-600 dark:text-purple-400" />
            <span className="text-sm font-semibold text-purple-700 dark:text-purple-400">
              {t('badge')}
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
            {t('title')}
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            {t('subtitle')}
          </p>
        </div>

        {/* Product List */}
        <ProductList
          products={newArrivalsProducts}
          maxItems={8}
          onFavoriteClick={handleFavoriteClick}
          onCopyClick={handleCopyClick}
        />
      </div>
    </section>
  );
}

