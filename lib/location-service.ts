// Location detection service with geolocation and IP-based fallback

import {
  CountryData,
  LocationDetectionResult,
  GeolocationPosition,
  IPLocationResponse,
  getCountryByCode,
  DEFAULT_COUNTRY,
  SUPPORTED_COUNTRIES,
} from '@/types/location';

const STORAGE_KEY = 'user-selected-country';
const DETECTION_CACHE_KEY = 'detected-location';
const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours

/**
 * Reverse geocoding: Convert lat/lng to country code
 * Using Nominatim (OpenStreetMap) - free tier
 * Alternative: Use ipapi.co or similar services
 */
async function reverseGeocode(
  position: GeolocationPosition
): Promise<string | null> {
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?` +
        `lat=${position.latitude}&lon=${position.longitude}&format=json&addressdetails=1`,
      {
        headers: {
          'User-Agent': 'BestSellerWatch/1.0', // Required by Nominatim
        },
      }
    );

    if (!response.ok) return null;

    const data = await response.json();
    const countryCode = data?.address?.country_code?.toUpperCase();

    return countryCode || null;
  } catch (error) {
    console.error('Reverse geocoding failed:', error);
    return null;
  }
}

/**
 * Get location using browser's Geolocation API
 */
export async function detectLocationViaGeolocation(): Promise<LocationDetectionResult | null> {
  return new Promise((resolve) => {
    if (!navigator.geolocation) {
      resolve(null);
      return;
    }

    const timeout = setTimeout(() => {
      resolve(null);
    }, 10000); // 10 second timeout

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        clearTimeout(timeout);

        const geoPosition: GeolocationPosition = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
        };

        const countryCode = await reverseGeocode(geoPosition);

        if (countryCode && SUPPORTED_COUNTRIES[countryCode]) {
          const result: LocationDetectionResult = {
            country: getCountryByCode(countryCode),
            detectionMethod: 'geolocation',
            confidence: 'high',
            timestamp: Date.now(),
          };

          // Cache the detection
          cacheDetection(result);
          resolve(result);
        } else {
          resolve(null);
        }
      },
      (error) => {
        clearTimeout(timeout);
        console.error('Geolocation error:', error);
        resolve(null);
      },
      {
        timeout: 10000,
        maximumAge: 600000, // 10 minutes
        enableHighAccuracy: false,
      }
    );
  });
}

/**
 * Get location using IP-based detection
 * Using ipapi.co free tier (no API key needed)
 */
export async function detectLocationViaIP(): Promise<LocationDetectionResult | null> {
  try {
    const response = await fetch('https://ipapi.co/json/', {
      headers: {
        'Accept': 'application/json',
      },
    });

    if (!response.ok) return null;

    const data: IPLocationResponse = await response.json();
    const countryCode = data.country_code?.toUpperCase();

    if (countryCode && SUPPORTED_COUNTRIES[countryCode]) {
      const result: LocationDetectionResult = {
        country: getCountryByCode(countryCode),
        detectionMethod: 'ip',
        confidence: 'medium',
        timestamp: Date.now(),
      };

      cacheDetection(result);
      return result;
    }

    return null;
  } catch (error) {
    console.error('IP detection failed:', error);
    return null;
  }
}

/**
 * Multi-layer location detection with fallbacks
 * 1. Check cache for previous detection
 * 2. Try geolocation API
 * 3. Fallback to IP-based detection
 * 4. Use default country (Kyrgyzstan)
 */
export async function detectUserLocation(): Promise<{
  location: LocationDetectionResult;
  requiresManualSelection: boolean;
  isGeolocationDenied: boolean;
}> {
  // Layer 1: Check cache
  const cached = getCachedDetection();
  if (cached) {
    return {
      location: cached,
      requiresManualSelection: false,
      isGeolocationDenied: false,
    };
  }

  // Layer 2: Try geolocation
  let isGeolocationDenied = false;
  const geoLocation = await detectLocationViaGeolocation();
  if (geoLocation) {
    return {
      location: geoLocation,
      requiresManualSelection: false,
      isGeolocationDenied: false,
    };
  } else {
    // If geolocation fails, assume it was denied
    isGeolocationDenied = true;
  }

  // Layer 3: Fallback to IP detection
  const ipLocation = await detectLocationViaIP();
  if (ipLocation) {
    return {
      location: ipLocation,
      requiresManualSelection: false,
      isGeolocationDenied,
    };
  }

  // Layer 4: Both failed - use default country with geolocation denied flag
  const defaultResult: LocationDetectionResult = {
    country: DEFAULT_COUNTRY,
    detectionMethod: 'default',
    confidence: 'low',
    timestamp: Date.now(),
  };

  return {
    location: defaultResult,
    requiresManualSelection: false,
    isGeolocationDenied: true,
  };
}

/**
 * Save user's manual country selection to localStorage
 */
export function saveCountrySelection(countryCode: string): void {
  try {
    const country = getCountryByCode(countryCode);
    const selection: LocationDetectionResult = {
      country,
      detectionMethod: 'manual',
      confidence: 'high',
      timestamp: Date.now(),
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(selection));
  } catch (error) {
    console.error('Failed to save country selection:', error);
  }
}

/**
 * Get saved country selection from localStorage
 */
export function getSavedCountrySelection(): LocationDetectionResult | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return null;

    const parsed = JSON.parse(saved) as LocationDetectionResult;

    // Validate that the saved country still exists in our supported list
    if (SUPPORTED_COUNTRIES[parsed.country.code]) {
      return parsed;
    }

    return null;
  } catch (error) {
    console.error('Failed to get saved country selection:', error);
    return null;
  }
}

/**
 * Clear user's manual selection
 */
export function clearCountrySelection(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear country selection:', error);
  }
}

/**
 * Cache location detection result
 */
function cacheDetection(result: LocationDetectionResult): void {
  try {
    localStorage.setItem(DETECTION_CACHE_KEY, JSON.stringify(result));
  } catch (error) {
    console.error('Failed to cache detection:', error);
  }
}

/**
 * Get cached detection result if still valid
 */
function getCachedDetection(): LocationDetectionResult | null {
  try {
    const cached = localStorage.getItem(DETECTION_CACHE_KEY);
    if (!cached) return null;

    const parsed = JSON.parse(cached) as LocationDetectionResult;

    // Check if cache is still valid
    if (Date.now() - parsed.timestamp < CACHE_DURATION) {
      return parsed;
    }

    // Cache expired
    localStorage.removeItem(DETECTION_CACHE_KEY);
    return null;
  } catch (error) {
    console.error('Failed to get cached detection:', error);
    return null;
  }
}

/**
 * Check if location is manually selected (different from detected)
 */
export function isLocationManuallySelected(
  detected: LocationDetectionResult | null,
  selected: LocationDetectionResult | null
): boolean {
  if (!detected || !selected) return false;

  // If selection method is manual and country differs from detected
  return (
    selected.detectionMethod === 'manual' &&
    selected.country.code !== detected.country.code
  );
}

/**
 * Verify location via IP at checkout
 */
export async function verifyLocationAtCheckout(
  selectedCountry: string
): Promise<{
  isValid: boolean;
  detectedCountry: string | null;
  requiresUpdate: boolean;
}> {
  const ipLocation = await detectLocationViaIP();

  if (!ipLocation) {
    // Can't verify, allow to proceed
    return {
      isValid: true,
      detectedCountry: null,
      requiresUpdate: false,
    };
  }

  const isMatch = ipLocation.country.code === selectedCountry;

  return {
    isValid: isMatch,
    detectedCountry: ipLocation.country.code,
    requiresUpdate: !isMatch,
  };
}

