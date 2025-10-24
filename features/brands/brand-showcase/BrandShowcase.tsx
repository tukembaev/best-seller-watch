"use client";

import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface BrandShowcaseProps {
  id: string;
  badge?: string;
  productCount: string;
  title: string;
  subtitle: string;
  description: string;
  quote?: {
    text: string;
    author: string;
    title: string;
  };
  highlights: {
    title: string;
    items: string[];
  };
  buttonText: string;
  buttonLink: string;
  images: {
    main: string;
    secondary?: string;
  };
  layout?: "left" | "right";
  className?: string;
}

export function BrandShowcase({
  badge,
  productCount,
  title,
  subtitle,
  description,
  quote,
  highlights,
  buttonText,
  buttonLink,
  images,
  layout = "right",
  className,
}: BrandShowcaseProps) {
  return (
    <div className={cn("py-12 sm:py-16 lg:py-20", className)}>
      <div className="container px-4 sm:px-6">
        <div
          className={cn(
            "grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center",
            layout === "left" && "lg:flex-row-reverse"
          )}
        >
          {/* Content Section */}
          <div
            className={cn(
              "space-y-6",
              layout === "left" && "lg:order-2"
            )}
          >
            {badge && (
              <Badge variant="outline" className="text-xs sm:text-sm">
                {badge}
              </Badge>
            )}
            
            <div className="space-y-2">
              <p className="text-sm sm:text-base text-muted-foreground">
                {productCount}
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
                {title}
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground italic">
                {subtitle}
              </p>
            </div>

            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              {description}
            </p>

            {quote && (
              <blockquote className="border-l-4 border-primary pl-4 py-2 my-6">
                <p className="text-sm sm:text-base italic text-foreground mb-2">
                  {quote.text}
                </p>
                <footer className="text-xs sm:text-sm">
                  <strong className="font-semibold text-foreground">
                    {quote.author}
                  </strong>{" "}
                  <span className="text-muted-foreground">— {quote.title}</span>
                </footer>
              </blockquote>
            )}

            <div className="space-y-3">
              <h3 className="text-sm sm:text-base font-semibold text-primary">
                {highlights.title}
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                {highlights.items.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2 text-xs sm:text-sm text-muted-foreground"
                  >
                    <span className="text-primary mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link href={buttonLink}>
              <Button
                size="lg"
                className="group mt-6 bg-foreground text-background hover:bg-foreground/90"
              >
                {buttonText}
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>

          {/* Images Section */}
          <div
            className={cn(
              "relative",
              layout === "left" && "lg:order-1"
            )}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Main Image */}
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 sm:col-span-2 lg:col-span-1">
                <div className="absolute inset-0 flex items-center justify-center p-8">
                  <Image
                    src={images.main}
                    alt={title}
                    fill
                    className="object-contain"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
              </div>

              {/* Secondary Image */}
              {images.secondary && (
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 hidden sm:block">
                  <div className="absolute inset-0 flex items-center justify-center p-8">
                    <Image
                      src={images.secondary}
                      alt={`${title} secondary`}
                      fill
                      className="object-contain"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

