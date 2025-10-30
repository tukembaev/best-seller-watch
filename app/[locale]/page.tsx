import { InstagramFeed } from '@/features/home/instagram-feed';
import { BestSellingSection } from '@/features/home/best-selling';
import { NewArrivalsSection } from '@/features/home/new-arrivals';
import BrandMarquee from '@/components/brandMarquee/BrandMarquee';

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Instagram Feed Section */}
      <InstagramFeed />
      
      {/* Best Selling Section - Catalog */}

      
      {/* New Arrivals Section - Catalog */}
      <NewArrivalsSection />

      <BestSellingSection />

      <BrandMarquee />
    </div>
  );
}

