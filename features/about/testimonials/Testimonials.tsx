'use client';

import { useTranslations } from 'next-intl';
import { Star, Quote } from 'lucide-react';

export function Testimonials() {
  const t = useTranslations('about.testimonials');

  const testimonials = [
    {
      name: t('items.sarah.name'),
      company: t('items.sarah.company'),
      rating: 5,
      text: t('items.sarah.text'),
      avatar: '👩',
    },
    {
      name: t('items.michael.name'),
      company: t('items.michael.company'),
      rating: 5,
      text: t('items.michael.text'),
      avatar: '👨',
    },
    {
      name: t('items.emma.name'),
      company: t('items.emma.company'),
      rating: 5,
      text: t('items.emma.text'),
      avatar: '👩‍💼',
    },
    {
      name: t('items.david.name'),
      company: t('items.david.company'),
      rating: 5,
      text: t('items.david.text'),
      avatar: '👨‍💼',
    },
    {
      name: t('items.sophie.name'),
      company: t('items.sophie.company'),
      rating: 5,
      text: t('items.sophie.text'),
      avatar: '👩‍💻',
    },
  ];

  return (
    <section className="relative w-full py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
            {t('title')}
          </h2>
          
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            {t('description')}
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group relative bg-card border border-border rounded-2xl p-6 sm:p-8 hover:shadow-xl transition-all duration-300 hover:scale-105 overflow-hidden"
            >
              {/* Quote icon decoration */}
              <div className="absolute top-4 right-4 opacity-10">
                <Quote className="w-16 h-16 text-primary" />
              </div>

              <div className="relative z-10">
                {/* Avatar and info */}
                <div className="flex items-start gap-4 mb-4">
                  {/* Avatar */}
                  <div className="flex-shrink-0 w-14 h-14 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center text-2xl border-2 border-primary/20">
                    {testimonial.avatar}
                  </div>

                  {/* Name and company */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-bold mb-1 truncate">
                      {testimonial.name}
                    </h3>
                    <p className="text-sm text-muted-foreground truncate">
                      {testimonial.company}
                    </p>
                  </div>

                  {/* Quote icon button */}
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-muted/50 flex items-center justify-center opacity-50">
                    <Quote className="w-5 h-5" />
                  </div>
                </div>

                {/* Rating stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>

                {/* Testimonial text */}
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  &quot;{testimonial.text}&quot;
                </p>
              </div>

              {/* Hover effect border */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-lg sm:text-xl text-muted-foreground mb-6">
            {t('cta.text')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/shop"
              className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
            >
              {t('cta.shopButton')}
            </a>
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3 rounded-full border border-border bg-background font-semibold hover:bg-muted transition-colors"
            >
              {t('cta.contactButton')}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

