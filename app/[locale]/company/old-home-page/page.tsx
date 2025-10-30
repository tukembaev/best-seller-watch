import BrandMarquee from '@/components/brandMarquee/BrandMarquee';
import { HeroSection } from '@/features/home/hero/HeroSection';
import { BestSellingSection } from '@/features/home/best-selling';
import { NewArrivalsSection } from '@/features/home/new-arrivals';

export default function OldHomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <HeroSection />
      
      {/* Best Selling Section */}
      <BestSellingSection />
   
      {/* Watch Brands Marquee */}
      <BrandMarquee />
      
      {/* New Arrivals Section */}
      <NewArrivalsSection />
    </div>
  );
}

