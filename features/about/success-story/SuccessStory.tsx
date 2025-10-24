'use client';

import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { FileText, Briefcase, Star, Trophy } from 'lucide-react';
import Image from 'next/image';

export function SuccessStory() {
  const t = useTranslations('about.successStory');

  const stats = [
    {
      icon: FileText,
      value: t('stats.years.value'),
      label: t('stats.years.label'),
    },
    {
      icon: Briefcase,
      value: t('stats.projects.value'),
      label: t('stats.projects.label'),
    },
    {
      icon: Star,
      value: t('stats.reviews.value'),
      label: t('stats.reviews.label'),
    },
    {
      icon: Trophy,
      value: t('stats.awards.value'),
      label: t('stats.awards.label'),
    },
  ];

  return (
    <section className="relative w-full py-16 sm:py-24 bg-gradient-to-b from-background via-muted/20 to-background overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-20 h-20 opacity-20">
        <div className="grid grid-cols-6 gap-1">
          {Array.from({ length: 36 }).map((_, i) => (
            <div key={i} className="w-1 h-1 bg-primary rounded-full" />
          ))}
        </div>
      </div>
      
      <div className="absolute top-32 right-1/3 w-16 h-32 opacity-20">
        <div className="grid grid-cols-6 gap-1">
          {Array.from({ length: 48 }).map((_, i) => (
            <div key={i} className="w-1 h-1 bg-primary rounded-full" />
          ))}
        </div>
      </div>

      {/* Curved line decoration */}
      <div className="absolute bottom-0 left-10 w-48 h-48 opacity-10">
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <path
            d="M 10 200 Q 10 100 100 100"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
            strokeDasharray="5,5"
          />
        </svg>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-12">
          {/* Left content */}
          <div className="flex-1 max-w-2xl space-y-8">
            <div>
              <div className="inline-block mb-6">
                <span className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-primary">
                  {t('badge')}
                </span>
              </div>
              
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
                {t('title')}
              </h2>
              
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-8">
                {t('description')}
              </p>

              <Button size="lg" className="rounded-full px-8">
                {t('button')}
              </Button>
            </div>

            {/* Success Image */}
            <div className="relative w-full h-64 sm:h-80 rounded-2xl overflow-hidden shadow-lg group">
              <Image
                src="/success4.jpg"
                alt="Success Story"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </div>
          </div>

          {/* Right stats grid */}
          <div className="flex-1 w-full lg:max-w-xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={index}
                    className="group bg-card border border-border rounded-2xl p-6 sm:p-8 hover:shadow-lg transition-all duration-300 hover:scale-105"
                  >
                    <div className="flex flex-col items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      
                      <div>
                        <div className="text-3xl sm:text-4xl font-bold mb-2">
                          {stat.value}
                        </div>
                        <div className="text-sm sm:text-base text-muted-foreground">
                          {stat.label}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

