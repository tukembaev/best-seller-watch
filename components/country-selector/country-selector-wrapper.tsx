'use client';

import * as React from 'react';
import { CountrySelectorModal } from './country-selector-modal';
import { useLocation } from '@/lib/location-context';

/**
 * Wrapper component that automatically shows the country selector modal
 * when location detection fails or manual selection is required
 */
export function CountrySelectorWrapper() {
  const { showCountrySelector, setShowCountrySelector } = useLocation();

  return (
    <CountrySelectorModal
      open={showCountrySelector}
      onOpenChange={setShowCountrySelector}
    />
  );
}

