"use client"

import Link from "next/link"
import { useLocale } from "next-intl"
import { Watch } from "lucide-react"

export function Logo() {
  const locale = useLocale()
  
  return (
    <Link href={`/${locale}`} className="flex items-center gap-2">
      {/* Иконка для мобильных и десктопа */}
      <div className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <Watch className="h-5 w-5 sm:h-6 sm:w-6" />
      </div>
      {/* Полный текст только на средних и больших экранах */}
      <span className="hidden sm:inline font-bold text-lg lg:text-xl">
        Best Seller Watch
      </span>
      {/* Короткая версия на маленьких экранах */}
      <span className="sm:hidden font-bold text-sm">
        BSW
      </span>
    </Link>
  )
}

