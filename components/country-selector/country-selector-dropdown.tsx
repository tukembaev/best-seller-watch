'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useLocation } from '@/lib/location-context';
import { getAllCountries, CountryData } from '@/types/location';
import { Globe, Check, MapPin, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';

export function CountrySelectorDropdown() {
  const {
    selectedLocation,
    currentLocation,
    selectCountry,
    isLocationMismatch,
    setShowCountrySelector,
  } = useLocation();

  const countries = getAllCountries();
  const currentCountry = selectedLocation?.country || currentLocation?.country;

  const handleCountrySelect = (country: CountryData) => {
    // If selecting a different country, show confirmation modal
    if (currentCountry && country.code !== currentCountry.code) {
      selectCountry(country.code);
    } else {
      selectCountry(country.code);
    }
  };

  const handleOpenModal = () => {
    setShowCountrySelector(true);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className={cn(
            'gap-2 h-9 px-2 sm:px-3',
            isLocationMismatch && 'text-amber-600 dark:text-amber-400'
          )}
        >
          {currentCountry ? (
            <>
              <span className="text-base">{currentCountry.flag}</span>
              <span className="hidden sm:inline text-sm font-medium">
                {currentCountry.code}
              </span>
            </>
          ) : (
            <>
              <Globe className="h-4 w-4" />
              <span className="hidden sm:inline text-sm">Region</span>
            </>
          )}
          {isLocationMismatch && (
            <AlertTriangle className="h-3 w-3 animate-pulse" />
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-[280px] max-h-[400px] overflow-y-auto">
        <DropdownMenuLabel className="flex items-center gap-2">
          <MapPin className="h-4 w-4" />
          Select Your Country
        </DropdownMenuLabel>

        {/* Location mismatch warning */}
        {isLocationMismatch && (
          <>
            <div className="px-2 py-2 text-xs text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/20 mx-2 my-1 rounded">
              <div className="flex items-start gap-2">
                <AlertTriangle className="h-3 w-3 mt-0.5 flex-shrink-0" />
                <span>
                  Selected country differs from detected location. Prices may vary.
                </span>
              </div>
            </div>
            <DropdownMenuSeparator />
          </>
        )}

        {/* Auto-detected country */}
        {currentLocation &&
          currentLocation.detectionMethod !== 'default' &&
          currentLocation.detectionMethod !== 'manual' && (
            <>
              <div className="px-2 py-1.5 text-xs text-muted-foreground">
                Auto-detected
              </div>
              <DropdownMenuItem
                onClick={() => handleCountrySelect(currentLocation.country)}
                className="cursor-pointer"
              >
                <span className="text-lg mr-2">{currentLocation.country.flag}</span>
                <div className="flex-1">
                  <div className="font-medium">{currentLocation.country.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {currentLocation.country.currencySymbol} {currentLocation.country.currency}
                  </div>
                </div>
                {currentCountry?.code === currentLocation.country.code && (
                  <Check className="h-4 w-4 text-primary" />
                )}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
            </>
          )}

        {/* All countries */}
        <div className="px-2 py-1.5 text-xs text-muted-foreground">
          All regions
        </div>
        {countries.map((country) => (
          <DropdownMenuItem
            key={country.code}
            onClick={() => handleCountrySelect(country)}
            className="cursor-pointer"
          >
            <span className="text-lg mr-2">{country.flag}</span>
            <div className="flex-1">
              <div className="font-medium">{country.name}</div>
              <div className="text-xs text-muted-foreground">
                {country.currencySymbol} {country.currency}
              </div>
            </div>
            {currentCountry?.code === country.code && (
              <Check className="h-4 w-4 text-primary" />
            )}
          </DropdownMenuItem>
        ))}

        <DropdownMenuSeparator />

        {/* View all button */}
        <DropdownMenuItem onClick={handleOpenModal} className="cursor-pointer">
          <Globe className="h-4 w-4 mr-2" />
          View All Countries
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

