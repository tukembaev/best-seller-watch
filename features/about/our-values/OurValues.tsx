'use client';

import { useTranslations } from 'next-intl';
import { Clock, Heart, Sparkles, Users, Globe, Zap } from 'lucide-react';

export function OurValues() {
  const t = useTranslations('about.values');

  const values = [
    {
      icon: Clock,
      title: t('items.precision.title'),
      description: t('items.precision.description'),
      color: 'from-blue-500/20 to-cyan-500/20',
      iconColor: 'text-blue-500',
    },
    {
      icon: Heart,
      title: t('items.passion.title'),
      description: t('items.passion.description'),
      color: 'from-red-500/20 to-pink-500/20',
      iconColor: 'text-red-500',
    },
    {
      icon: Sparkles,
      title: t('items.excellence.title'),
      description: t('items.excellence.description'),
      color: 'from-yellow-500/20 to-orange-500/20',
      iconColor: 'text-yellow-500',
    },
    {
      icon: Users,
      title: t('items.customer.title'),
      description: t('items.customer.description'),
      color: 'from-green-500/20 to-emerald-500/20',
      iconColor: 'text-green-500',
    },
    {
      icon: Globe,
      title: t('items.heritage.title'),
      description: t('items.heritage.description'),
      color: 'from-purple-500/20 to-violet-500/20',
      iconColor: 'text-purple-500',
    },
    {
      icon: Zap,
      title: t('items.innovation.title'),
      description: t('items.innovation.description'),
      color: 'from-indigo-500/20 to-blue-500/20',
      iconColor: 'text-indigo-500',
    },
  ];

  return (
    <section className="relative w-full py-16 sm:py-24 bg-gradient-to-b from-background via-muted/30 to-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block mb-4">
            <span className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-primary">
              {t('badge')}
            </span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
            {t('title')}
          </h2>
          
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            {t('description')}
          </p>
        </div>

        {/* Values grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <div
                key={index}
                className="group relative bg-card border border-border rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:scale-105 overflow-hidden"
              >
                {/* Gradient background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${value.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                
                <div className="relative z-10">
                  {/* Icon */}
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${value.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-7 h-7 ${value.iconColor}`} />
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-xl sm:text-2xl font-bold mb-3">
                    {value.title}
                  </h3>
                  
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </div>

                {/* Decorative corner element */}
                <div className="absolute -top-2 -right-2 w-20 h-20 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Icon className="w-full h-full" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
      
      </div>
    </section>
  );
}

