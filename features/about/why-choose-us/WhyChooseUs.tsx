'use client';

import { useTranslations } from 'next-intl';
import { Award, Truck, Headphones, Shield } from 'lucide-react';
import Image from 'next/image';

export function WhyChooseUs() {
  const t = useTranslations('about.whyChooseUs');

  const features = [
    {
      icon: Award,
      title: t('features.quality.title'),
      description: t('features.quality.description'),
    },
    {
      icon: Truck,
      title: t('features.shipping.title'),
      description: t('features.shipping.description'),
    },
    {
      icon: Headphones,
      title: t('features.support.title'),
      description: t('features.support.description'),
    },
    {
      icon: Shield,
      title: t('features.warranty.title'),
      description: t('features.warranty.description'),
    },
  ];

  return (
    <section className="relative w-full py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left side - Title and description */}
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              {t('title')}
            </h2>
            
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-12">
              {t('description')}
            </p>

            {/* Image */}
            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-border shadow-2xl">
              <Image
                src="/success3.jpg"
                alt={t('title')}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
          </div>

          {/* Right side - Features */}
          <div className="order-1 lg:order-2 space-y-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="group bg-card border border-border rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:scale-[1.02]"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="text-lg sm:text-xl font-semibold mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

