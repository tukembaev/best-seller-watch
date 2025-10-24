"use client";

import Image from "next/image";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export interface CategoryCardProps {
  id: string;
  name: string;
  slug: string;
  image: string;
  productCount: number;
  badge?: {
    text: string;
    variant?: "default" | "secondary" | "destructive" | "outline";
  };
  className?: string;
}

export function CategoryCard({
  name,
  slug,
  image,
  productCount,
  badge,
  className,
}: CategoryCardProps) {
  return (
    <Link href={`/categories/${slug}`} className="group">
      <Card
        className={cn(
          "overflow-hidden transition-all duration-300 hover:shadow-xl hover:scale-[1.02] border-0",
          className
        )}
      >
        <div className="relative aspect-[4/3] bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900">
          {badge && (
            <Badge
              variant={badge.variant || "default"}
              className="absolute top-3 left-3 z-10 text-[10px] sm:text-xs px-2 py-0.5"
            >
              {badge.text}
            </Badge>
          )}
          <div className="relative w-full h-full flex items-center justify-center p-8">
            <Image
              src={image}
              alt={name}
              fill
              className="object-contain transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          </div>
        </div>
        <div className="p-4 sm:p-5 bg-card">
          <h3 className="text-base sm:text-lg font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
            {name}
          </h3>
          <p className="text-xs sm:text-sm text-primary font-medium">
            {productCount} products
          </p>
        </div>
      </Card>
    </Link>
  );
}

