"use client"

import { useTranslations } from "next-intl"
import Link from "next/link"
import { Facebook, Twitter, Instagram, Youtube } from "lucide-react"

export function Footer() {
  const t = useTranslations('footer')
  
  return (
    <footer className="border-t-2 border-beige-border bg-background">
      <div className="container px-4 sm:px-6 py-6 sm:py-8 md:py-12">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-center text-xs sm:text-sm text-muted-foreground md:text-left order-2 md:order-1">
            {t('copyright')}
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 order-1 md:order-2">
            <span className="text-xs sm:text-sm text-muted-foreground">{t('followUs')}:</span>
            <div className="h-px w-8 bg-beige-300 hidden sm:block" />
            <div className="flex gap-3 sm:gap-2">
              <Link
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-beige-600 transition-colors p-1 border border-transparent hover:border-beige-200 rounded-md"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </Link>
              <Link
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-beige-600 transition-colors p-1 border border-transparent hover:border-beige-200 rounded-md"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </Link>
              <Link
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-beige-600 transition-colors p-1 border border-transparent hover:border-beige-200 rounded-md"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </Link>
              <Link
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-beige-600 transition-colors p-1 border border-transparent hover:border-beige-200 rounded-md"
                aria-label="Youtube"
              >
                <Youtube className="h-5 w-5" />
                <span className="sr-only">Youtube</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

