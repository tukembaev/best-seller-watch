'use client';

import { HeroBadge } from './hero-badge';
import { HeroContent } from './hero-content';
import { useTranslations } from 'next-intl';

export function HeroSection() {
  const t = useTranslations();

  return (
    <section className="relative  w-full overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-y-0 right-36 w-1/2 bg-contain bg-right bg-no-repeat opacity-100"
        style={{ backgroundImage: 'url(/richard.png)' }}
      />
      
      {/* Subtle Gradient Overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent" />
      
      {/* Optional: Grid pattern overlay */}
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
      
      {/* Content Container */}
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex flex-col justify-center min-h-[70vh] py-12 sm:py-16">
          {/* Badge */}
          <div className="mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <HeroBadge text="New onboarding experience" href="#" />
          </div>

          {/* Main Content */}
          <div className="animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-150">
            <HeroContent
              title="Лучшие часы для особых моментов."
              description="Мы делаем выбор идеальных часов простым. Элегантный дизайн, надежное качество, швейцарская точность и эксклюзивные коллекции для каждого стиля."
              primaryButtonText="Начать покупки"
              primaryButtonHref="/shop"
              secondaryButtonText="Смотреть коллекции"
              secondaryButtonHref="/categories"
            />
          </div>

          {/* Optional: Hero Image/Mockup - will be added later */}
          <div className="absolute right-0 bottom-0 w-1/2 h-1/2 opacity-20 pointer-events-none hidden lg:block">
            {/* Placeholder for future mockup image */}
        </div>
        </div>
      </div>
    </section>
  );
}

