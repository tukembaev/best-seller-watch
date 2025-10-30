'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  LocationContextState,
  LocationDetectionResult,
  CountryData,
} from '@/types/location';
import {
  detectUserLocation,
  saveCountrySelection,
  clearCountrySelection,
  isLocationManuallySelected,
  getSavedCountrySelection,
} from '@/lib/location-service';

interface LocationContextValue extends LocationContextState {
  retryDetection: () => Promise<void>;
  getCurrentCountry: () => CountryData | null;
}

const LocationContext = createContext<LocationContextValue | undefined>(undefined);

interface LocationProviderProps {
  children: React.ReactNode;
}

export function LocationProvider({ children }: LocationProviderProps) {
  const [state, setState] = useState<LocationContextState>({
    currentLocation: null,
    selectedLocation: null,
    isLocationMismatch: false,
    isGeolocationDenied: false,
    isLoading: true,
    hasAttemptedDetection: false,
  });

  // Initial location detection
  useEffect(() => {
    detectLocation();
  }, []);

  const detectLocation = async () => {
    setState((prev) => ({ ...prev, isLoading: true }));

    try {
      const result = await detectUserLocation();

      setState({
        currentLocation: result.location,
        selectedLocation: result.location,
        isLocationMismatch: false,
        isGeolocationDenied: result.isGeolocationDenied,
        isLoading: false,
        hasAttemptedDetection: true,
      });
    } catch (error) {
      console.error('Location detection failed:', error);
      setState((prev) => ({
        ...prev,
        isLoading: false,
        hasAttemptedDetection: true,
      }));
    }
  };

  const retryDetection = useCallback(async () => {
    await detectLocation();
  }, []);

  const getCurrentCountry = useCallback((): CountryData | null => {
    return state.selectedLocation?.country || state.currentLocation?.country || null;
  }, [state.selectedLocation, state.currentLocation]);

  const value: LocationContextValue = {
    ...state,
    retryDetection,
    getCurrentCountry,
  };

  return (
    <LocationContext.Provider value={value}>
      {children}
    </LocationContext.Provider>
  );
}

export function useLocation() {
  const context = useContext(LocationContext);
  if (context === undefined) {
    throw new Error('useLocation must be used within a LocationProvider');
  }
  return context;
}

// Hook for getting current country
export function useCurrentCountry(): CountryData | null {
  const { getCurrentCountry } = useLocation();
  return getCurrentCountry();
}

// Hook for checking if prices should be masked
export function usePriceMasking(): {
  shouldMaskPrices: boolean;
  isGeolocationDenied: boolean;
} {
  const { isGeolocationDenied } = useLocation();

  // Mask prices only if geolocation is completely denied
  const shouldMaskPrices = isGeolocationDenied;

  return {
    shouldMaskPrices,
    isGeolocationDenied,
  };
}

