# Country-Based Pricing System

## Overview

This document describes the implementation of a sophisticated country-based pricing system with geolocation detection, IP-based fallback, manual country selection, and intelligent price masking to prevent price comparison abuse.

---

## Features

✅ **Multi-layer location detection** (Geolocation → IP → Manual)  
✅ **Automatic price localization** for 22+ countries  
✅ **Free shipping** displayed for all regions  
✅ **Price masking** when location cannot be verified  
✅ **Warning system** for region mismatches  
✅ **localStorage persistence** for user preferences  
✅ **Checkout validation** to prevent price manipulation  

---

## Supported Countries

### Western Countries
- 🇺🇸 United States (USD)
- 🇬🇧 United Kingdom (GBP)
- 🇨🇦 Canada (CAD)
- 🇦🇺 Australia (AUD)
- 🇨🇭 Switzerland (CHF)

### European Union
- 🇩🇪 Germany (EUR)
- 🇫🇷 France (EUR)

### Asia-Pacific
- 🇯🇵 Japan (JPY)
- 🇮🇳 India (INR)
- 🇦🇪 UAE (AED)

### CIS Countries (Central Asia & Eastern Europe)
- 🇰🇬 Kyrgyzstan (KGS)
- 🇰🇿 Kazakhstan (KZT)
- 🇺🇿 Uzbekistan (UZS)
- 🇹🇯 Tajikistan (TJS)
- 🇹🇲 Turkmenistan (TMT)
- 🇦🇲 Armenia (AMD)
- 🇦🇿 Azerbaijan (AZN)
- 🇬🇪 Georgia (GEL)
- 🇧🇾 Belarus (BYN)
- 🇲🇩 Moldova (MDL)
- 🇷🇺 Russia (RUB)
- 🇺🇦 Ukraine (UAH)

---

## Architecture

### File Structure

```
lib/
├── location-service.ts       # Geolocation & IP detection logic
├── location-context.tsx      # React context for location state
├── pricing-service.ts        # Price lookup & masking logic

types/
├── location.ts               # Location & country type definitions
├── pricing.ts                # Pricing type definitions

components/
└── country-selector/
    ├── country-selector-modal.tsx         # Full modal for country selection
    ├── country-selector-dropdown.tsx      # Header dropdown selector
    ├── country-selector-wrapper.tsx       # Auto-display wrapper
    └── index.ts

features/
└── product/
    └── product-card/
        └── ProductCard.tsx   # Updated with regional pricing
```

---

## How It Works

### 1. Location Detection Flow

```
┌─────────────────────────────────────┐
│   User visits site                  │
└────────────┬────────────────────────┘
             │
             ▼
┌─────────────────────────────────────┐
│ Check localStorage for saved choice │
└────────────┬────────────────────────┘
             │ Not found
             ▼
┌─────────────────────────────────────┐
│ Check detection cache (24h TTL)    │
└────────────┬────────────────────────┘
             │ Expired/Not found
             ▼
┌─────────────────────────────────────┐
│ Request Geolocation API permission  │
└────────────┬────────────────────────┘
             │
      ┌──────┴───────┐
      │              │
   Granted        Denied
      │              │
      ▼              ▼
┌──────────┐   ┌──────────────┐
│ Use GPS  │   │ Try IP-based │
│ Location │   │  Detection   │
└────┬─────┘   └───────┬──────┘
     │                 │
     │          ┌──────┴──────┐
     │          │             │
     │       Success       Failed
     │          │             │
     └──────────┴─────────────┘
                │
                ▼
      ┌─────────────────────┐
      │ Show country modal  │
      │ (manual selection)  │
      └─────────────────────┘
```

### 2. Price Display Logic

```typescript
// Priority 1: If user manually selected country WITHOUT geolocation
if (manualSelection && geolocationDenied) {
  // MASK PRICES - show "Price Hidden"
  display = "Prices for this region will be visible after location confirmation"
}

// Priority 2: If price not available in selected region
else if (!price.available) {
  display = "Price unavailable in your region"
  disableAddToCart = true
}

// Priority 3: If manual selection differs from detected location
else if (selectedCountry !== detectedCountry) {
  display = price + "⚠️ Prices may vary from your actual region"
}

// Priority 4: Normal display
else {
  display = price + "✅ Free Shipping"
}
```

---

## Component Usage

### 1. LocationProvider (App-wide)

Wrap your entire app with `LocationProvider` in `app/[locale]/layout.tsx`:

```tsx
import { LocationProvider } from '@/lib/location-context';

export default function Layout({ children }) {
  return (
    <LocationProvider>
      {children}
    </LocationProvider>
  );
}
```

### 2. Country Selector in Header

Add the dropdown to your header:

```tsx
import { CountrySelectorDropdown } from '@/components/country-selector';

export function Header() {
  return (
    <header>
      <CountrySelectorDropdown />
    </header>
  );
}
```

### 3. Auto-display Modal

Add the wrapper component to show modal when needed:

```tsx
import { CountrySelectorWrapper } from '@/components/country-selector/country-selector-wrapper';

export default function Layout({ children }) {
  return (
    <>
      {children}
      <CountrySelectorWrapper />
    </>
  );
}
```

### 4. Use in Product Components

```tsx
import { useCurrentCountry, usePriceMasking } from '@/lib/location-context';
import { getRegionalPrice, getPriceDisplayState } from '@/lib/pricing-service';

function ProductCard({ product }) {
  const currentCountry = useCurrentCountry();
  const { shouldMaskPrices, isLocationMismatch } = usePriceMasking();
  
  const [price, setPrice] = useState(null);
  
  useEffect(() => {
    if (currentCountry) {
      getRegionalPrice(product.id, currentCountry.code)
        .then(setPrice);
    }
  }, [currentCountry, product.id]);
  
  // Price will automatically show/hide based on masking rules
}
```

---

## API Integration

### Current Implementation (Mock Data)

Currently uses mock pricing database in `lib/pricing-service.ts`:

```typescript
const MOCK_PRICING_DATABASE = {
  'watch-1': {
    US: { price: 2499, originalPrice: 2999, discount: 17 },
    KG: { price: 209999, originalPrice: 249999, discount: 16 },
    // ... other countries
  }
}
```

### Migration to Real API

Replace the mock `getPrice` function with actual API calls:

```typescript
export async function getPrice(params: GetPriceParams): Promise<GetPriceResult> {
  const { productId, countryCode } = params;
  
  // Replace this with your actual API endpoint
  const response = await fetch(`/api/products/${productId}/price`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ countryCode }),
  });
  
  if (!response.ok) {
    return {
      price: 0,
      currency: getCountryByCode(countryCode).currency,
      currencySymbol: getCountryByCode(countryCode).currencySymbol,
      available: false,
      freeShipping: false,
    };
  }
  
  const data = await response.json();
  
  return {
    price: data.price,
    currency: data.currency,
    currencySymbol: data.currencySymbol,
    originalPrice: data.originalPrice,
    discount: data.discount,
    available: data.available,
    freeShipping: true, // Always free shipping
  };
}
```

### Backend API Contract

Your backend should implement this endpoint:

**Endpoint:** `POST /api/products/:productId/price`

**Request Body:**
```json
{
  "countryCode": "US"
}
```

**Response:**
```json
{
  "price": 2499,
  "currency": "USD",
  "currencySymbol": "$",
  "originalPrice": 2999,
  "discount": 17,
  "available": true
}
```

---

## Location Detection Services

### Geolocation API

Uses browser's native Geolocation API with reverse geocoding via **Nominatim (OpenStreetMap)**:

- **Service:** Free, no API key required
- **Rate Limit:** 1 request/second
- **Accuracy:** High (GPS-based)
- **User Agent Required:** Yes (`BestSellerWatch/1.0`)

### IP-based Detection

Uses **ipapi.co** for IP geolocation:

- **Service:** Free tier (1,000 requests/day)
- **Rate Limit:** 1,000/day (no API key)
- **Accuracy:** Medium (ISP location)
- **Upgrade:** For production, consider upgrading to paid tier

**Alternative Services:**
- ipgeolocation.io (50k requests/month free)
- ipstack.com (10k requests/month free)
- ip-api.com (45 requests/minute free)

---

## Security & Edge Cases

### 1. Price Masking (Anti-Abuse)

**Problem:** Users could deny geolocation, select cheaper countries, and browse prices.

**Solution:** If user manually selects a country while geolocation is denied:
- Hide all prices
- Show: "Prices for this region will be visible after location confirmation"
- Disable "Add to Cart" buttons

### 2. Checkout Validation

At checkout, verify the user's actual location:

```typescript
import { verifyLocationAtCheckout } from '@/lib/location-service';

async function handleCheckout() {
  const verification = await verifyLocationAtCheckout(selectedCountry);
  
  if (!verification.isValid) {
    alert(`Your location (${verification.detectedCountry}) doesn't match 
           selected region (${selectedCountry}). Updating prices...`);
    
    // Update to correct prices
    updateCartPrices(verification.detectedCountry);
  }
}
```

### 3. Region Mismatch Warning

If user manually selects a different country than detected:
- Show warning: "⚠️ Prices may vary from your actual region"
- Still display prices (since location was detected)
- Re-verify at checkout

### 4. Cache Strategy

- **Detection Cache:** 24 hours (localStorage)
- **Manual Selection:** Persists indefinitely (until cleared)
- **Price Cache:** Consider implementing if API is slow

---

## Free Shipping Display

**Always show "Free Shipping" badge** for all countries when price is visible:

```tsx
<Badge className="bg-green-100 text-green-700">
  <Truck className="h-3 w-3 mr-1" />
  Free Shipping
</Badge>
```

This appears on:
- Product cards
- Product detail pages
- Cart items
- Checkout summary

---

## Localization & Currency Formatting

### Currency Display

The system automatically formats prices based on currency type:

```typescript
// For currencies without decimals (JPY, large INR amounts)
formatPrice(349999, '¥', 'JPY')
// Output: "¥349,999"

// For currencies with decimals (USD, EUR, GBP)
formatPrice(2499, '$', 'USD')
// Output: "$2,499.00"
```

### Adding New Countries

1. **Add country data** in `types/location.ts`:
```typescript
export const SUPPORTED_COUNTRIES = {
  // ...
  XX: {
    code: 'XX',
    name: 'Country Name',
    currency: 'XXX',
    currencySymbol: '¤',
    flag: '🏳️',
  },
}
```

2. **Add pricing data** in `lib/pricing-service.ts`:
```typescript
'watch-1': {
  // ...
  XX: { price: 1234, originalPrice: 1499, discount: 18, available: true },
}
```

3. **Update conversion rates** in `addMockProductPricing`:
```typescript
const rates = {
  // ...
  XX: { rate: 1.23, symbol: '¤' },
}
```

---

## Testing Checklist

### Location Detection
- [ ] Geolocation permission granted → detects correct country
- [ ] Geolocation permission denied → falls back to IP
- [ ] Both fail → shows country selection modal
- [ ] Manual selection persists after page reload
- [ ] Cache expires after 24 hours

### Price Display
- [ ] Correct price shown for detected country
- [ ] Prices masked when geolocation denied + manual selection
- [ ] Warning shown when manual ≠ detected
- [ ] "Free Shipping" always visible with valid price
- [ ] "Add to Cart" disabled when price unavailable

### Country Selector
- [ ] Dropdown shows current country with flag
- [ ] Modal displays all 22+ countries
- [ ] Auto-detected country highlighted in modal
- [ ] Warning shown when geolocation denied
- [ ] Selection updates prices immediately

### Edge Cases
- [ ] Product without price data → shows "unavailable"
- [ ] Network error during detection → graceful fallback
- [ ] Unsupported country detected → defaults to US
- [ ] Cart prices update when country changes
- [ ] Checkout validates actual location

---

## Performance Considerations

### Lazy Loading
- Location detection starts on app mount
- Price fetching happens per-product (on-demand)
- Country selector loads with header

### Optimization Tips
1. **Batch price requests** for product lists
2. **Cache prices** in React context (avoid re-fetching)
3. **Debounce country changes** to prevent rapid API calls
4. **Prefetch prices** for visible products only

### Network Usage
- Initial detection: 2 requests (geolocation + IP fallback)
- Per product: 1 request (price lookup)
- Country change: N requests (N = visible products)

---

## Troubleshooting

### Prices not showing
1. Check if `LocationProvider` is wrapping the app
2. Verify product has pricing data for selected country
3. Check browser console for API errors
4. Ensure country code matches SUPPORTED_COUNTRIES

### Location detection fails
1. Verify HTTPS (required for Geolocation API)
2. Check CORS settings for IP detection service
3. Test with different browsers
4. Clear localStorage cache

### Wrong country detected
1. IP-based detection may be inaccurate (use manual selection)
2. VPN/proxy may affect detection
3. Nominatim rate limits exceeded (implement caching)

---

## Future Enhancements

### Planned Features
- [ ] Server-side location detection (via middleware)
- [ ] Currency conversion API integration
- [ ] Multi-currency cart support
- [ ] Geofencing for shipping restrictions
- [ ] A/B testing for pricing strategies
- [ ] Analytics for regional pricing effectiveness

### API Improvements
- [ ] GraphQL endpoint for batch price queries
- [ ] WebSocket for real-time price updates
- [ ] CDN caching for static price data
- [ ] Price history tracking

---

## License & Credits

This pricing system was built for **Best Seller Watch** e-commerce platform.

### Third-party Services
- **Nominatim** (OpenStreetMap) - Reverse geocoding
- **ipapi.co** - IP geolocation
- **Browser Geolocation API** - GPS location

### Dependencies
- React 18+
- Next.js 14+
- TypeScript 5+
- TailwindCSS 3+

---

## Support

For questions or issues related to the pricing system:

1. Check this README
2. Review code comments in `lib/location-service.ts` and `lib/pricing-service.ts`
3. Test with browser DevTools (Network tab + Console)
4. Verify localStorage state: `localStorage.getItem('user-selected-country')`

---

**Last Updated:** October 2025  
**Version:** 1.0.0

