'use client';

import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface HeroBadgeProps {
  text: string;
  href?: string;
}

export function HeroBadge({ text, href = '#' }: HeroBadgeProps) {
  return (
    <Link 
      href={href}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border/40 bg-background/50 backdrop-blur-sm hover:bg-background/80 transition-all duration-300 group"
    >
      <span className="text-sm text-muted-foreground">{text}</span>
      <ArrowRight className="w-3.5 h-3.5 text-muted-foreground group-hover:translate-x-1 transition-transform duration-300" />
    </Link>
  );
}

