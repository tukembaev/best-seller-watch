'use client';

import * as React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { getAllCountries, CountryData } from '@/types/location';
import { useLocation } from '@/lib/location-context';
import { MapPin, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CountrySelectorModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  description?: string;
}

export function CountrySelectorModal({
  open,
  onOpenChange,
  title = 'Select your country',
  description = 'Choose your country to see accurate prices and shipping information',
}: CountrySelectorModalProps) {
  const { selectCountry, currentLocation, isGeolocationDenied } = useLocation();
  const [selectedCode, setSelectedCode] = React.useState<string | null>(null);

  const countries = getAllCountries();

  const handleSelect = (country: CountryData) => {
    setSelectedCode(country.code);
  };

  const handleConfirm = () => {
    if (selectedCode) {
      selectCountry(selectedCode);
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <MapPin className="h-5 w-5 text-primary" />
            {title}
          </DialogTitle>
          <DialogDescription className="text-base">
            {description}
          </DialogDescription>
        </DialogHeader>

        {/* Warning if geolocation was denied */}
        {isGeolocationDenied && (
          <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4">
            <div className="flex gap-3">
              <AlertCircle className="h-5 w-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-amber-800 dark:text-amber-200">
                <p className="font-semibold mb-1">Location access denied</p>
                <p>
                  Prices will be shown as approximate until you enable location access.
                  You can still browse, but actual pricing will be confirmed at checkout.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Auto-detected country hint */}
        {currentLocation && currentLocation.detectionMethod !== 'default' && (
          <div className="text-sm text-muted-foreground bg-muted/50 rounded-lg p-3">
            <span className="font-medium">Detected location:</span>{' '}
            <span className="text-foreground">
              {currentLocation.country.flag} {currentLocation.country.name}
            </span>
          </div>
        )}

        {/* Country Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 py-4">
          {countries.map((country) => (
            <button
              key={country.code}
              onClick={() => handleSelect(country)}
              className={cn(
                'flex items-center gap-3 p-4 rounded-lg border-2 transition-all',
                'hover:border-primary hover:bg-primary/5',
                selectedCode === country.code
                  ? 'border-primary bg-primary/10'
                  : 'border-border',
                'text-left'
              )}
            >
              <span className="text-3xl">{country.flag}</span>
              <div className="flex-1">
                <div className="font-semibold text-foreground">{country.name}</div>
                <div className="text-sm text-muted-foreground">
                  {country.currencySymbol} {country.currency}
                </div>
              </div>
              {currentLocation?.country.code === country.code && (
                <div className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">
                  Detected
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t">
          <Button
            onClick={handleConfirm}
            disabled={!selectedCode}
            className="flex-1"
            size="lg"
          >
            Confirm Selection
          </Button>
          <Button
            onClick={() => onOpenChange(false)}
            variant="outline"
            className="flex-1"
            size="lg"
          >
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

