"use client"

import Link from "next/link"
import { useTranslations, useLocale } from "next-intl"
import {
  Store,
  Tag,
  Layers,
  Info,
  Mail,
  BookOpen,
  HelpCircle,
  Truck,
  CreditCard,
  ChevronRight,
} from "lucide-react"
import { useState } from "react"
import { cn } from "@/lib/utils"
import { ThemeToggle } from "@/components/theme-toggle"
import { LanguageToggle } from "@/components/language-toggle"

interface MobileNavigationProps {
  onClose: () => void
}

export function MobileNavigation({ onClose }: MobileNavigationProps) {
  const t = useTranslations("nav")
  const locale = useLocale()
  const [openSection, setOpenSection] = useState<string | null>(null)

  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? null : section)
  }

  return (
    <div className="flex flex-col gap-4 py-4">
      {/* Settings toggles */}
      <div className="flex items-center justify-between px-2 pb-4 border-b">
        <span className="text-sm font-medium">Settings</span>
        <div className="flex items-center gap-2">
          <LanguageToggle />
          <ThemeToggle />
        </div>
      </div>

      {/* Каталог */}
      <div className="flex flex-col">
        <button
          onClick={() => toggleSection("catalog")}
          className="flex items-center justify-between px-2 py-3 text-sm font-medium hover:bg-accent rounded-md transition-colors"
        >
          <span>{t("catalog")}</span>
          <ChevronRight
            className={cn(
              "h-4 w-4 transition-transform",
              openSection === "catalog" && "rotate-90"
            )}
          />
        </button>
        {openSection === "catalog" && (
          <div className="flex flex-col gap-1 pl-4 py-2">
            <MobileNavItem
              href={`/${locale}/shop`}
              icon={<Store className="h-4 w-4" />}
              onClick={onClose}
            >
              {t("shop")}
            </MobileNavItem>
            <MobileNavItem
              href={`/${locale}/categories`}
              icon={<Layers className="h-4 w-4" />}
              onClick={onClose}
            >
              {t("categories")}
            </MobileNavItem>
            <MobileNavItem
              href={`/${locale}/brands`}
              icon={<Tag className="h-4 w-4" />}
              onClick={onClose}
            >
              {t("brands")}
            </MobileNavItem>
          </div>
        )}
      </div>

      {/* Компания */}
      <div className="flex flex-col">
        <button
          onClick={() => toggleSection("company")}
          className="flex items-center justify-between px-2 py-3 text-sm font-medium hover:bg-accent rounded-md transition-colors"
        >
          <span>{t("company")}</span>
          <ChevronRight
            className={cn(
              "h-4 w-4 transition-transform",
              openSection === "company" && "rotate-90"
            )}
          />
        </button>
        {openSection === "company" && (
          <div className="flex flex-col gap-1 pl-4 py-2">
            <MobileNavItem
              href={`/${locale}/about`}
              icon={<Info className="h-4 w-4" />}
              onClick={onClose}
            >
              {t("about")}
            </MobileNavItem>
            <MobileNavItem
              href={`/${locale}/contact`}
              icon={<Mail className="h-4 w-4" />}
              onClick={onClose}
            >
              {t("contact")}
            </MobileNavItem>
            <MobileNavItem
              href={`/${locale}/blog`}
              icon={<BookOpen className="h-4 w-4" />}
              onClick={onClose}
            >
              {t("blog")}
            </MobileNavItem>
            <MobileNavItem
              href={`/${locale}/company/old-home-page`}
              icon={<BookOpen className="h-4 w-4" />}
              onClick={onClose}
            >
              {t("oldHomePage")}
            </MobileNavItem>
          </div>
        )}
      </div>

      {/* Поддержка */}
      <div className="flex flex-col">
        <button
          onClick={() => toggleSection("support")}
          className="flex items-center justify-between px-2 py-3 text-sm font-medium hover:bg-accent rounded-md transition-colors"
        >
          <span>{t("support")}</span>
          <ChevronRight
            className={cn(
              "h-4 w-4 transition-transform",
              openSection === "support" && "rotate-90"
            )}
          />
        </button>
        {openSection === "support" && (
          <div className="flex flex-col gap-1 pl-4 py-2">
            <MobileNavItem
              href={`/${locale}/faq`}
              icon={<HelpCircle className="h-4 w-4" />}
              onClick={onClose}
            >
              {t("faq")}
            </MobileNavItem>
            <MobileNavItem
              href={`/${locale}/delivery`}
              icon={<Truck className="h-4 w-4" />}
              onClick={onClose}
            >
              {t("delivery")}
            </MobileNavItem>
            <MobileNavItem
              href={`/${locale}/payment`}
              icon={<CreditCard className="h-4 w-4" />}
              onClick={onClose}
            >
              {t("payment")}
            </MobileNavItem>
          </div>
        )}
      </div>
    </div>
  )
}

function MobileNavItem({
  href,
  icon,
  children,
  onClick,
}: {
  href: string
  icon: React.ReactNode
  children: React.ReactNode
  onClick: () => void
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="flex items-center gap-3 px-2 py-2.5 text-sm hover:bg-accent rounded-md transition-colors"
    >
      <span className="text-muted-foreground">{icon}</span>
      <span>{children}</span>
    </Link>
  )
}

