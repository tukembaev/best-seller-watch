// Pricing types for country-based pricing system

export interface RegionalPrice {
  countryCode: string;
  price: number;
  currency: string;
  currencySymbol: string;
  originalPrice?: number; // For discounts
  discount?: number; // Percentage
  available: boolean;
  freeShipping: boolean; // Always true in our implementation
}

export interface PriceDisplayState {
  canShowPrice: boolean; // False when location is manually selected without geolocation
  price?: RegionalPrice;
  maskingReason?: 
    | 'location-confirmation-required'
    | 'price-unavailable'
    | 'region-mismatch'
    | 'geolocation-denied';
  warningMessage?: string;
}

export interface ProductPricing {
  productId: string;
  regionalPrices: Record<string, RegionalPrice>; // key: country code
}

// Mock pricing data structure - replace with API calls later
export interface PricingAPIResponse {
  productId: string;
  prices: {
    [countryCode: string]: {
      price: number;
      originalPrice?: number;
      discount?: number;
      available: boolean;
    };
  };
}

// For API integration
export interface GetPriceParams {
  productId: string;
  countryCode: string;
}

export interface GetPriceResult {
  price: number;
  currency: string;
  currencySymbol: string;
  originalPrice?: number;
  discount?: number;
  available: boolean;
  freeShipping: boolean;
}

