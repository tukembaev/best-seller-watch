'use client';
import {
  Marquee,
  MarqueeContent,
  MarqueeFade,
  MarqueeItem,
} from '@/components/ui/shadcn-io/marquee';
import { Watch } from 'lucide-react';
import Image from 'next/image';

const watchBrands = [
  { name: 'Rolex', image: '/watchBrands/rolex.png' },
  { name: 'Omega', image: '/watchBrands/omega.png' },
  { name: 'Casio', image: '/watchBrands/casio.png' },
  { name: 'Seiko', image: '/watchBrands/seiko.png' },
  { name: 'Tissot', image: '/watchBrands/tissot.png' },
  { name: 'Rado', image: '/watchBrands/rado.png' },
  { name: 'Longines', image: '/watchBrands/longines.png' },
];

const BrandMarquee = () => (
  <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-10 space-y-3">
          <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground/60 font-medium">
            Партнеры и бренды
          </p>
          <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-foreground/90">
            Проверенное качество
          </h2>
          <p className="text-muted-foreground/70 text-base max-w-2xl mx-auto leading-relaxed">
            Работаем только с легендарными производителями, чья репутация подтверждена десятилетиями
          </p>
        </div>
        <div className="flex w-full items-center justify-center py-6 sm:py-8">
    <Marquee>
      <MarqueeFade side="left" />
      <MarqueeFade side="right" />
      <MarqueeContent>
        {watchBrands.map((brand, index) => (
          <MarqueeItem className="h-32 w-32 mx-8" key={index}>
            <div className="relative h-full w-full flex items-center justify-center">
              <Image
                alt={brand.name}
                src={brand.image}
                width={128}
                height={128}
                className="object-contain  hover:grayscale-0 transition-all duration-300"
            />
            </div>
          </MarqueeItem>
        ))}
      </MarqueeContent>
    </Marquee>
  </div>
        </div>

);
export default BrandMarquee;