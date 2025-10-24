'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface HeroContentProps {
  title: string;
  description: string;
  primaryButtonText: string;
  primaryButtonHref: string;
  secondaryButtonText: string;
  secondaryButtonHref: string;
}

export function HeroContent({
  title,
  description,
  primaryButtonText,
  primaryButtonHref,
  secondaryButtonText,
  secondaryButtonHref,
}: HeroContentProps) {
  return (
    <div className="flex flex-col gap-8 max-w-3xl">
      {/* Title */}
      <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight tracking-tight">
        {title}
      </h1>

      {/* Description */}
      <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl leading-relaxed">
        {description}
      </p>

      {/* CTA Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
        <Button
          asChild
          size="lg"
          className="px-8 py-6 text-base font-medium rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
        >
          <Link href={primaryButtonHref}>{primaryButtonText}</Link>
        </Button>

        <Button
          asChild
          size="lg"
          variant="outline"
          className="px-8 py-6 text-base font-medium rounded-full border-border/40 bg-transparent hover:bg-background/80 group"
        >
          <Link href={secondaryButtonHref} className="flex items-center gap-2">
            {secondaryButtonText}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </Button>
      </div>
    </div>
  );
}

