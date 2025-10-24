'use client';

import * as React from 'react';
import Image from 'next/image';
import Autoplay from 'embla-carousel-autoplay';
import { Card } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '@/components/ui/carousel';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { 
  Crown, 
  Shield, 
  Zap, 
  Award,
  Gem,
  ArrowRight,
  Check
} from 'lucide-react';

interface WatchFeature {
  id: number;
  name: string;
  title: string;
  subtitle: string;
  features: string[];
  price: string;
  bgGradient: string;
  icon: React.ElementType;
  accentColor: string;
  image: string;
}

const watches: WatchFeature[] = [
  {
    id: 1,
    name: 'ROLEX SUBMARINER',
    title: 'Легенда дайвинга',
    subtitle: 'Классика, проверенная временем',
    features: [
      'Водонепроницаемость 300м',
      'Автоматический механизм',
      'Сапфировое стекло',
    ],
    price: '₽890,000',
    bgGradient: 'from-slate-950 via-slate-900 to-slate-950',
    icon: Shield,
    accentColor: 'from-blue-400 to-cyan-400',
    image: '/watches/rolex.png',
  },
  {
    id: 2,
    name: 'OMEGA SPEEDMASTER',
    title: 'Лунные часы',
    subtitle: 'Первые часы на Луне',
    features: [
      'Хронограф',
      'Тахиметрическая шкала',
      'Легендарная история',
    ],
    price: '₽645,000',
    bgGradient: 'from-gray-950 via-gray-900 to-gray-950',
    icon: Award,
    accentColor: 'from-amber-400 to-orange-400',
    image: '/watches/omega.png',
  },
  {
    id: 3,
    name: 'PATEK PHILIPPE',
    title: 'Вершина мастерства',
    subtitle: 'Швейцарская элита',
    features: [
      'Ручная сборка',
      'Инвестиция в будущее',
      'Ограниченная серия',
    ],
    price: '₽2,450,000',
    bgGradient: 'from-slate-950 via-slate-900 to-slate-950',
    icon: Crown,
    accentColor: 'from-purple-400 to-pink-400',
    image: '/watches/patek1.png',
  },
  {
    id: 4,
    name: 'TAG HEUER CARRERA',
    title: 'Спортивная элегантность',
    subtitle: 'Для настоящих чемпионов',
    features: [
      'Гоночное наследие',
      'Современный дизайн',
      'Точность хронографа',
    ],
    price: '₽385,000',
    bgGradient: 'from-gray-950 via-gray-900 to-gray-950',
    icon: Zap,
    accentColor: 'from-red-400 to-orange-400',
    image: '/watches/richard.png',
  },
  {
    id: 5,
    name: 'CARTIER SANTOS',
    title: 'Икона авиации',
    subtitle: 'Элегантность и стиль',
    features: [
      'Квадратный корпус',
      'Видимые винты',
      'Парижский шик',
    ],
    price: '₽725,000',
    bgGradient: 'from-slate-950 via-slate-900 to-slate-950',
    icon: Gem,
    accentColor: 'from-emerald-400 to-teal-400',
    image: '/watches/jacob.png',
  },
];

export function BestSellingSection() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  
  const autoplayPlugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  );

  React.useEffect(() => {
    if (!api) return;

    setCurrent(api.selectedScrollSnap());
    api.on('select', () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  return (
    <section className="relative w-full py-12 sm:py-16 overflow-hidden bg-gradient-to-b from-background via-muted/20 to-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16 space-y-4 sm:space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-amber-500/10 to-amber-600/10 border border-amber-500/20">
            <Crown className="w-4 h-4 text-amber-600" />
            <span className="text-sm font-semibold text-amber-700 dark:text-amber-400">
              Премиальная коллекция
            </span>
          </div>
          <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight">
            Лучшие продажи
          </h2>
          <p className="text-muted-foreground text-xl max-w-3xl mx-auto leading-relaxed">
            Откройте для себя самые желанные часы сезона. Каждая модель — это произведение искусства, 
            воплощение мастерства и непревзойденного качества.
          </p>
        </div>

        {/* Carousel */}
        <div className="relative">
          <Carousel
            setApi={setApi}
            plugins={[autoplayPlugin.current]}
            opts={{
              loop: true,
              align: 'center',
            }}
            onMouseEnter={() => autoplayPlugin.current.stop()}
            onMouseLeave={() => autoplayPlugin.current.play()}
            className="w-full max-w-8xl mx-auto"
          >
            <CarouselContent className="py-12">
              {watches.map((watch, index) => {
                const Icon = watch.icon;
                const isActive = index === current;
                
                return (
                  <CarouselItem key={watch.id} className="md:basis-1/3 lg:basis-1/3">
                    <Card
                      className={cn(
                        'transition-all duration-700 ease-out border-0 overflow-hidden group',
                        isActive
                          ? 'scale-110 opacity-100 shadow-2xl shadow-foreground/10 z-10'
                          : 'scale-75 opacity-30 blur-[1px]'
                      )}
                      style={{
                        transform: isActive 
                          ? 'perspective(1200px) translateZ(60px) scale(1.1)' 
                          : index < current
                            ? 'perspective(1200px) translateZ(-40px) rotateY(20deg) scale(0.75)'
                            : 'perspective(1200px) translateZ(-40px) rotateY(-20deg) scale(0.75)',
                        transformStyle: 'preserve-3d',
                      }}
                    >
                      <div className="relative h-[600px] rounded-2xl overflow-hidden">
                        {/* Background Gradient */}
                        <div className={cn(
                          'absolute inset-0 bg-gradient-to-br',
                          watch.bgGradient
                        )}>
                          {/* Animated gradient overlay */}
                          <div className={cn(
                            'absolute inset-0 bg-gradient-to-tr transition-opacity duration-500',
                            watch.accentColor,
                            isActive ? 'opacity-10' : 'opacity-5'
                          )} />
                          
                          {/* Grid pattern */}
                          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDAgTSAwIDIwIEwgNDAgMjAgTSAyMCAwIEwgMjAgNDAgTSAwIDMwIEwgNDAgMzAgTSAzMCAwIEwgMzAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjAzIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-20" />
                        </div>

                        {/* Content */}
                        <div className="relative h-full flex flex-col p-8">
                          {/* Watch Image */}
                          <div className="flex items-center justify-center mb-6" style={{ height: '320px' }}>
                            <div className={cn(
                              'relative w-full h-full transition-all duration-700 overflow-hidden rounded-xl group/image cursor-zoom-in',
                              isActive && 'scale-105'
                            )}>
                              <Image
                                src={watch.image}
                                alt={watch.name}
                                fill
                                className="object-contain  "
                                priority={index === 0}
                              />
                      
                            </div>
                          </div>

                          {/* Watch Info */}
                          <div className="space-y-4">
                            <div>
                              <p className={cn(
                                'text-xs font-bold uppercase tracking-wider mb-2 bg-gradient-to-r bg-clip-text text-transparent',
                                watch.accentColor
                              )}>
                                {watch.name}
                              </p>
                              <h3 className="text-2xl font-bold text-white mb-1 leading-tight">
                                {watch.title}
                              </h3>
                              <p className="text-sm text-gray-300">
                                {watch.subtitle}
                              </p>
                            </div>

                            {/* Features */}
                            <div className="space-y-2">
                              {watch.features.map((feature, idx) => (
                                <div key={idx} className="flex items-center gap-2">
                                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                                  <span className="text-xs text-gray-300">{feature}</span>
                                </div>
                              ))}
                            </div>

                            {/* Price & CTA */}
                            <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                              <div>
                                <p className="text-xs text-gray-400 mb-1">Цена от</p>
                                <p className="text-2xl font-bold text-white">{watch.price}</p>
                              </div>
                              <Button
                                size="sm"
                                className={cn(
                                  'bg-gradient-to-r text-white border-0 hover:shadow-lg transition-all group/btn',
                                  watch.accentColor,
                                  isActive ? 'opacity-100' : 'opacity-70'
                                )}
                              >
                                <span>Подробнее</span>
                                <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover/btn:translate-x-1" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
            
            <CarouselPrevious className="left-0 sm:left-4 h-12 w-12 bg-background/90 backdrop-blur-md hover:bg-background shadow-xl border-2" />
            <CarouselNext className="right-0 sm:right-4 h-12 w-12 bg-background/90 backdrop-blur-md hover:bg-background shadow-xl border-2" />
          </Carousel>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-2 mt-8 sm:mt-12">
          {watches.map((_, index) => (
            <button
              key={index}
              onClick={() => api?.scrollTo(index)}
              className={cn(
                'h-2 rounded-full transition-all duration-300',
                current === index
                  ? 'w-12 bg-gradient-to-r from-amber-500 to-amber-600 shadow-lg shadow-amber-500/50'
                  : 'w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50'
              )}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
