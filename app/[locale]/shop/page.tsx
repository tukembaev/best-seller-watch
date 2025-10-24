'use client';

import * as React from 'react';
import { ProductCard, ProductCardData } from '@/features/product/product-card';
import { ProductFilters, FilterState } from '@/features/product/product-filters';
import { Pagination } from '@/components/ui/pagination';
import { Button } from '@/components/ui/button';
import { SlidersHorizontal } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

// Mock data for products
const MOCK_PRODUCTS: ProductCardData[] = [
  {
    id: '1',
    name: 'Rolex Submariner Date',
    description: 'Iconic dive watch with ceramic bezel',
    price: 12500,
    originalPrice: 14000,
    discount: 11,
    images: ['/watches/rolex.png', '/watches/rolex.png'],
    rating: 4.9,
    reviewCount: 128,
    badge: 'bestseller',
  },
  {
    id: '2',
    name: 'Omega Seamaster 300M',
    description: 'Professional diving watch with Co-Axial movement',
    price: 5800,
    originalPrice: 6200,
    discount: 6,
    images: ['/watches/omega.png', '/watches/omega.png'],
    rating: 4.8,
    reviewCount: 95,
    badge: 'trending',
  },
  {
    id: '3',
    name: 'Patek Philippe Nautilus',
    description: 'Luxury sports watch with integrated bracelet',
    price: 32000,
    images: ['/watches/patek1.png', '/watches/patek1.png'],
    rating: 5.0,
    reviewCount: 67,
    badge: 'new-arrival',
  },
  {
    id: '4',
    name: 'Richard Mille RM 027',
    description: 'Ultra-light tourbillon watch',
    price: 750000,
    images: ['/watches/richard.png', '/watches/richard.png'],
    rating: 4.9,
    reviewCount: 24,
    badge: 'bestseller',
  },
  {
    id: '5',
    name: 'Jacob & Co Astronomia',
    description: 'Mechanical marvel with rotating display',
    price: 580000,
    originalPrice: 620000,
    discount: 6,
    images: ['/watches/jacob.png', '/watches/jacob.png'],
    rating: 5.0,
    reviewCount: 18,
    badge: 'new-arrival',
  },
  {
    id: '6',
    name: 'Rolex Daytona',
    description: 'Legendary chronograph for racing enthusiasts',
    price: 28000,
    images: ['/watches/rollii.png', '/watches/rollii.png'],
    rating: 4.9,
    reviewCount: 156,
    badge: 'trending',
  },
  {
    id: '7',
    name: 'Omega Speedmaster Professional',
    description: 'The Moonwatch - tested by NASA',
    price: 6500,
    originalPrice: 7000,
    discount: 7,
    images: ['/watches/omega.png', '/watches/omega.png'],
    rating: 4.8,
    reviewCount: 203,
  },
  {
    id: '8',
    name: 'Patek Philippe Calatrava',
    description: 'Timeless dress watch excellence',
    price: 28500,
    images: ['/watches/patek1.png', '/watches/patek1.png'],
    rating: 4.9,
    reviewCount: 89,
    badge: 'bestseller',
  },
  {
    id: '9',
    name: 'Rolex GMT-Master II',
    description: 'Dual time zone functionality',
    price: 15500,
    images: ['/watches/rolex.png', '/watches/rolex.png'],
    rating: 4.8,
    reviewCount: 142,
  },
  {
    id: '10',
    name: 'Omega Constellation',
    description: 'Elegant design with precision',
    price: 4800,
    originalPrice: 5200,
    discount: 8,
    images: ['/watches/omega.png', '/watches/omega.png'],
    rating: 4.7,
    reviewCount: 76,
    badge: 'new-arrival',
  },
];

export default function ShopPage() {
  const [filters, setFilters] = React.useState<FilterState>({
    search: '',
    categories: [],
    priceMin: '',
    priceMax: '',
    brands: [],
    features: [],
  });
  const [currentPage, setCurrentPage] = React.useState(1);
  const [itemsPerPage, setItemsPerPage] = React.useState(10);
  const [mobileFiltersOpen, setMobileFiltersOpen] = React.useState(false);

  // Filter products based on current filters
  const filteredProducts = React.useMemo(() => {
    return MOCK_PRODUCTS.filter((product) => {
      // Search filter
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        const matchesSearch =
          product.name.toLowerCase().includes(searchLower) ||
          product.description.toLowerCase().includes(searchLower);
        if (!matchesSearch) return false;
      }

      // Price filter
      if (filters.priceMin && product.price < parseFloat(filters.priceMin)) {
        return false;
      }
      if (filters.priceMax && product.price > parseFloat(filters.priceMax)) {
        return false;
      }

      // For demo purposes, all products pass category/brand/feature filters
      return true;
    });
  }, [filters]);

  // Paginate products
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Reset to first page when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [filters, itemsPerPage]);

  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleItemsPerPageChange = (newItemsPerPage: number) => {
    setItemsPerPage(newItemsPerPage);
  };

  return (
    <div className="container px-4 sm:px-6 py-6 sm:py-8 lg:py-12">
      {/* Page Header */}
      <div className="mb-8 space-y-2">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
          Watch Collection
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground">
          Discover our exquisite collection of luxury timepieces
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
        {/* Desktop Filters - Hidden on mobile */}
        <aside className="hidden lg:block lg:w-64 xl:w-72 flex-shrink-0">
          <div className="sticky top-6">
            <ProductFilters filters={filters} onFilterChange={handleFilterChange} />
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {/* Mobile Filter Button */}
          <div className="lg:hidden mb-6">
            <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" className="w-full gap-2">
                  <SlidersHorizontal className="h-4 w-4" />
                  Filters
                  {(filters.categories.length +
                    filters.brands.length +
                    filters.features.length +
                    (filters.priceMin ? 1 : 0) +
                    (filters.priceMax ? 1 : 0) +
                    (filters.search ? 1 : 0)) >
                    0 && (
                    <span className="ml-auto bg-primary text-primary-foreground rounded-full px-2 py-0.5 text-xs font-semibold">
                      {filters.categories.length +
                        filters.brands.length +
                        filters.features.length +
                        (filters.priceMin ? 1 : 0) +
                        (filters.priceMax ? 1 : 0) +
                        (filters.search ? 1 : 0)}
                    </span>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-full sm:w-96 overflow-y-auto">
                <ProductFilters filters={filters} onFilterChange={handleFilterChange} />
              </SheetContent>
            </Sheet>
          </div>

          {/* Results Info */}
          <div className="mb-6">
            <p className="text-sm text-muted-foreground">
              Showing {paginatedProducts.length} of {filteredProducts.length} products
            </p>
          </div>

          {/* Products Grid */}
          {paginatedProducts.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
                {paginatedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    showAddToCart
                    className="h-full"
                  />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-8">
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    totalItems={filteredProducts.length}
                    itemsPerPage={itemsPerPage}
                    onPageChange={handlePageChange}
                    onItemsPerPageChange={handleItemsPerPageChange}
                  />
                </div>
              )}
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 space-y-4">
              <p className="text-xl font-semibold text-muted-foreground">No products found</p>
              <p className="text-sm text-muted-foreground">
                Try adjusting your filters to see more results
              </p>
              <Button
                variant="outline"
                onClick={() =>
                  setFilters({
                    search: '',
                    categories: [],
                    priceMin: '',
                    priceMax: '',
                    brands: [],
                    features: [],
                  })
                }
              >
                Clear all filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
