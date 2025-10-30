// Location and country types for geolocation-based pricing

export interface CountryData {
  code: string; // ISO 3166-1 alpha-2 code (e.g., "US", "GB", "IN")
  name: string;
  currency: string; // ISO 4217 currency code (e.g., "USD", "GBP", "INR")
  currencySymbol: string; // e.g., "$", "£", "₹"
  flag: string; // emoji flag
}

export interface LocationDetectionResult {
  country: CountryData;
  detectionMethod: 'geolocation' | 'ip' | 'manual' | 'default';
  confidence: 'high' | 'medium' | 'low';
  timestamp: number;
}

export interface GeolocationPosition {
  latitude: number;
  longitude: number;
  accuracy?: number;
}

export interface IPLocationResponse {
  country_code: string;
  country_name: string;
  currency?: string;
}

export interface LocationContextState {
  currentLocation: LocationDetectionResult | null;
  selectedLocation: LocationDetectionResult | null;
  isLocationMismatch: boolean; // When manual selection differs from detected
  isGeolocationDenied: boolean;
  isLoading: boolean;
  hasAttemptedDetection: boolean;
}

export type LocationDetectionStatus = 
  | 'idle'
  | 'detecting'
  | 'success'
  | 'geolocation-denied'
  | 'ip-fallback'
  | 'failed'
  | 'manual-required';

// Supported countries with their pricing and shipping info
// Main 5 countries: Kyrgyzstan, Kazakhstan, Uzbekistan, India, Russia
export const SUPPORTED_COUNTRIES: Record<string, CountryData> = {
  KG: {
    code: 'KG',
    name: 'Kyrgyzstan',
    currency: 'KGS',
    currencySymbol: 'с',
    flag: '🇰🇬',
  },
  KZ: {
    code: 'KZ',
    name: 'Kazakhstan',
    currency: 'KZT',
    currencySymbol: '₸',
    flag: '🇰🇿',
  },
  UZ: {
    code: 'UZ',
    name: 'Uzbekistan',
    currency: 'UZS',
    currencySymbol: "so'm",
    flag: '🇺🇿',
  },
  IN: {
    code: 'IN',
    name: 'India',
    currency: 'INR',
    currencySymbol: '₹',
    flag: '🇮🇳',
  },
  RU: {
    code: 'RU',
    name: 'Russia',
    currency: 'RUB',
    currencySymbol: '₽',
    flag: '🇷🇺',
  },
};

// Default fallback country - Kyrgyzstan
export const DEFAULT_COUNTRY: CountryData = SUPPORTED_COUNTRIES.KG;

// Get country data by code
export function getCountryByCode(code: string): CountryData {
  return SUPPORTED_COUNTRIES[code.toUpperCase()] || DEFAULT_COUNTRY;
}

// Get all countries as array
export function getAllCountries(): CountryData[] {
  return Object.values(SUPPORTED_COUNTRIES);
}

