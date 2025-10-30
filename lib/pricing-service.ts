// Pricing service for country-based product pricing

import {
  RegionalPrice,
  PriceDisplayState,
  GetPriceParams,
  GetPriceResult,
  ProductPricing,
} from '@/types/pricing';
import { getCountryByCode } from '@/types/location';

/**
 * Mock pricing database
 * In production, replace with API calls to your backend
 * 
 * Structure: { productId: { countryCode: priceData } }
 */
// Main 5 countries: Kyrgyzstan, Kazakhstan, Uzbekistan, India, Russia
const MOCK_PRICING_DATABASE: Record<string, Record<string, Omit<RegionalPrice, 'countryCode' | 'currency' | 'currencySymbol' | 'freeShipping'>>> = {
  // Sample product prices for 5 main countries
  'watch-1': {
    KG: { price: 209999, originalPrice: 249999, discount: 16, available: true },
    KZ: { price: 1099999, originalPrice: 1299999, discount: 15, available: true },
    UZ: { price: 27999999, originalPrice: 33999999, discount: 18, available: true },
    IN: { price: 199999, originalPrice: 239999, discount: 17, available: true },
    RU: { price: 219999, originalPrice: 259999, discount: 15, available: true },
  },
  'watch-2': {
    KG: { price: 159999, originalPrice: 189999, discount: 16, available: true },
    KZ: { price: 839999, originalPrice: 989999, discount: 15, available: true },
    UZ: { price: 21299999, originalPrice: 25799999, discount: 17, available: true },
    IN: { price: 149999, originalPrice: 179999, discount: 17, available: true },
    RU: { price: 167999, originalPrice: 199999, discount: 16, available: true },
  },
  'watch-3': {
    KG: { price: 294999, available: true },
    KZ: { price: 1549999, available: true },
    UZ: { price: 39299999, available: true },
    IN: { price: 279999, available: true },
    RU: { price: 309999, available: true },
  },
  'watch-4': {
    KG: { price: 75999, originalPrice: 92999, discount: 18, available: true },
    KZ: { price: 399999, originalPrice: 489999, discount: 18, available: true },
    UZ: { price: 10099999, originalPrice: 12399999, discount: 19, available: true },
    IN: { price: 69999, originalPrice: 84999, discount: 18, available: true },
    RU: { price: 79999, originalPrice: 97999, discount: 18, available: true },
  },
};

/**
 * Get price for a product in a specific country
 * 
 * API Contract: getPrice(productId, countryCode) → { price, currency, available }
 * 
 * @param params - Product ID and country code
 * @returns Price data with availability
 */
export async function getPrice(
  params: GetPriceParams
): Promise<GetPriceResult> {
  const { productId, countryCode } = params;

  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 100));

  const country = getCountryByCode(countryCode);
  const productPrices = MOCK_PRICING_DATABASE[productId];

  // Check if product has pricing data
  if (!productPrices) {
    return {
      price: 0,
      currency: country.currency,
      currencySymbol: country.currencySymbol,
      available: false,
      freeShipping: false,
    };
  }

  // Check if price exists for this country
  const priceData = productPrices[countryCode];
  if (!priceData) {
    return {
      price: 0,
      currency: country.currency,
      currencySymbol: country.currencySymbol,
      available: false,
      freeShipping: false,
    };
  }

  // Return price with free shipping (always true)
  return {
    price: priceData.price,
    currency: country.currency,
    currencySymbol: country.currencySymbol,
    originalPrice: priceData.originalPrice,
    discount: priceData.discount,
    available: priceData.available,
    freeShipping: true, // Always free shipping
  };
}

/**
 * Get regional price with full country data
 */
export async function getRegionalPrice(
  productId: string,
  countryCode: string
): Promise<RegionalPrice> {
  const country = getCountryByCode(countryCode);
  const priceResult = await getPrice({ productId, countryCode });

  return {
    countryCode,
    currency: country.currency,
    currencySymbol: country.currencySymbol,
    price: priceResult.price,
    originalPrice: priceResult.originalPrice,
    discount: priceResult.discount,
    available: priceResult.available,
    freeShipping: true,
  };
}


/**
 * Format price for display
 */
export function formatPrice(
  amount: number,
  currencySymbol: string,
  currency: string
): string {
  // For currencies without decimals (JPY, INR for large amounts)
  if (currency === 'JPY' || (currency === 'INR' && amount >= 1000)) {
    return `${currencySymbol}${amount.toLocaleString('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })}`;
  }

  // For currencies with decimals
  return `${currencySymbol}${amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

/**
 * Add regional pricing to mock database (for development/testing)
 */
export function addMockProductPricing(productId: string, basePriceUSD: number): void {
  if (MOCK_PRICING_DATABASE[productId]) {
    return; // Already exists
  }

  // Currency conversion rates for 5 main countries (approximate)
  const rates = {
    KG: { rate: 84, symbol: 'с' },
    KZ: { rate: 440, symbol: '₸' },
    UZ: { rate: 11200, symbol: "so'm" },
    IN: { rate: 82, symbol: '₹' },
    RU: { rate: 88, symbol: '₽' },
  };

  const pricing: any = {};

  Object.entries(rates).forEach(([code, { rate }]) => {
    const price = Math.round(basePriceUSD * rate);
    pricing[code] = {
      price,
      available: true,
    };
  });

  MOCK_PRICING_DATABASE[productId] = pricing;
}

/**
 * Get all pricing for a product (for caching/prefetch)
 */
export async function getProductPricing(productId: string): Promise<ProductPricing> {
  const regionalPrices: Record<string, RegionalPrice> = {};

  // Only 5 main countries
  const countries = ['KG', 'KZ', 'UZ', 'IN', 'RU'];

  for (const countryCode of countries) {
    regionalPrices[countryCode] = await getRegionalPrice(productId, countryCode);
  }

  return {
    productId,
    regionalPrices,
  };
}

