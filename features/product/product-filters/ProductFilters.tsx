'use client';

import * as React from 'react';
import { Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

export interface FilterState {
  search: string;
  categories: string[];
  priceMin: string;
  priceMax: string;
  brands: string[];
  features: string[];
}

interface ProductFiltersProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  className?: string;
}

const CATEGORIES = [
  { id: 'electronics', name: 'Electronics', count: 324 },
  { id: 'clothing', name: 'Clothing', count: 189 },
  { id: 'home', name: 'Home & Garden', count: 156 },
  { id: 'books', name: 'Books', count: 97 },
  { id: 'sports', name: 'Sport & Outdoors', count: 134 },
  { id: 'beauty', name: 'Beauty & Health', count: 112 },
];

const BRANDS = [
  { id: 'rolex', name: 'Rolex', count: 45 },
  { id: 'omega', name: 'Omega', count: 38 },
  { id: 'casio', name: 'Casio', count: 52 },
  { id: 'tissot', name: 'Tissot', count: 31 },
  { id: 'seiko', name: 'Seiko', count: 29 },
];

const FEATURES = [
  { id: 'free-shipping', name: 'Free Shipping' },
  { id: 'fast-delivery', name: 'Fast Delivery' },
  { id: 'warranty', name: 'Warranty Included' },
  { id: 'top-rated', name: 'Top Rated (4+ stars)' },
];

export function ProductFilters({ filters, onFilterChange, className }: ProductFiltersProps) {
  const handleSearchChange = (value: string) => {
    onFilterChange({ ...filters, search: value });
  };

  const handleCategoryToggle = (categoryId: string) => {
    const newCategories = filters.categories.includes(categoryId)
      ? filters.categories.filter((c) => c !== categoryId)
      : [...filters.categories, categoryId];
    onFilterChange({ ...filters, categories: newCategories });
  };

  const handleBrandToggle = (brandId: string) => {
    const newBrands = filters.brands.includes(brandId)
      ? filters.brands.filter((b) => b !== brandId)
      : [...filters.brands, brandId];
    onFilterChange({ ...filters, brands: newBrands });
  };

  const handleFeatureToggle = (featureId: string) => {
    const newFeatures = filters.features.includes(featureId)
      ? filters.features.filter((f) => f !== featureId)
      : [...filters.features, featureId];
    onFilterChange({ ...filters, features: newFeatures });
  };

  const handlePriceChange = (type: 'min' | 'max', value: string) => {
    if (type === 'min') {
      onFilterChange({ ...filters, priceMin: value });
    } else {
      onFilterChange({ ...filters, priceMax: value });
    }
  };

  const clearAllFilters = () => {
    onFilterChange({
      search: '',
      categories: [],
      priceMin: '',
      priceMax: '',
      brands: [],
      features: [],
    });
  };

  const activeFiltersCount =
    filters.categories.length +
    filters.brands.length +
    filters.features.length +
    (filters.priceMin ? 1 : 0) +
    (filters.priceMax ? 1 : 0) +
    (filters.search ? 1 : 0);

  return (
    <div className={cn('rounded-lg border bg-card p-6 shadow-sm', className)}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-bold">Filters</h2>
          {activeFiltersCount > 0 && (
            <Badge variant="secondary" className="rounded-full">
              {activeFiltersCount}
            </Badge>
          )}
        </div>
        {activeFiltersCount > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearAllFilters}
            className="text-primary hover:text-primary/80"
          >
            Clear All
          </Button>
        )}
      </div>

      <div className="space-y-6">
        {/* Search */}
        <div>
          <label className="text-sm font-medium mb-2 block">Search</label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search products..."
              value={filters.search}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="pl-9"
            />
          </div>
        </div>

        <Separator />

        {/* Categories */}
        <div>
          <h3 className="text-sm font-medium mb-3">Categories</h3>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => (
              <Button
                key={category.id}
                variant={filters.categories.includes(category.id) ? 'default' : 'outline'}
                size="sm"
                onClick={() => handleCategoryToggle(category.id)}
                className={cn(
                  'justify-between gap-2 transition-all',
                  filters.categories.includes(category.id) && 'bg-foreground text-background'
                )}
              >
                <span>{category.name}</span>
                <Badge
                  variant="secondary"
                  className={cn(
                    'rounded-full',
                    filters.categories.includes(category.id) && 'bg-background/20 text-background'
                  )}
                >
                  {category.count}
                </Badge>
              </Button>
            ))}
          </div>
        </div>

        <Separator />

        {/* Price Range */}
        <div>
          <h3 className="text-sm font-medium mb-3">Price Range</h3>
          <div className="flex gap-2">
            <Input
              type="number"
              placeholder="Min"
              value={filters.priceMin}
              onChange={(e) => handlePriceChange('min', e.target.value)}
              className="w-full"
            />
            <Input
              type="number"
              placeholder="Max"
              value={filters.priceMax}
              onChange={(e) => handlePriceChange('max', e.target.value)}
              className="w-full"
            />
          </div>
        </div>

        <Separator />

        {/* Popular Brands */}
        <div>
          <h3 className="text-sm font-medium mb-3">Popular Brands</h3>
          <div className="space-y-2">
            {BRANDS.map((brand) => (
              <Button
                key={brand.id}
                variant={filters.brands.includes(brand.id) ? 'default' : 'outline'}
                size="sm"
                onClick={() => handleBrandToggle(brand.id)}
                className={cn(
                  'w-full justify-between transition-all',
                  filters.brands.includes(brand.id) && 'bg-foreground text-background'
                )}
              >
                <span>{brand.name}</span>
                <Badge
                  variant="secondary"
                  className={cn(
                    'rounded-full',
                    filters.brands.includes(brand.id) && 'bg-background/20 text-background'
                  )}
                >
                  {brand.count}
                </Badge>
              </Button>
            ))}
          </div>
        </div>

        <Separator />

        {/* Features */}
        <div>
          <h3 className="text-sm font-medium mb-3">Features</h3>
          <div className="space-y-2">
            {FEATURES.map((feature) => (
              <Button
                key={feature.id}
                variant={filters.features.includes(feature.id) ? 'default' : 'outline'}
                size="sm"
                onClick={() => handleFeatureToggle(feature.id)}
                className={cn(
                  'w-full justify-start gap-2 transition-all',
                  filters.features.includes(feature.id) && 'bg-foreground text-background'
                )}
              >
                {feature.id === 'fast-delivery' && filters.features.includes(feature.id) ? (
                  <span className="text-xs">✓</span>
                ) : (
                  <span
                    className={cn(
                      'h-4 w-4 rounded border-2',
                      filters.features.includes(feature.id) ? 'border-background' : 'border-border'
                    )}
                  />
                )}
                <span>{feature.name}</span>
              </Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

