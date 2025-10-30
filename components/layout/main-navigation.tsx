"use client"

import Link from "next/link"
import { useTranslations, useLocale } from "next-intl"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { 
  Store, 
  Tag, 
  Layers, 
  Info, 
  Mail, 
  BookOpen, 
  HelpCircle, 
  Truck, 
  CreditCard
} from "lucide-react"

export function MainNavigation() {
  const t = useTranslations('nav')
  const locale = useLocale()
  
  return (
    <NavigationMenu>
      <NavigationMenuList className="flex-wrap">
        {/* Каталог */}
        <NavigationMenuItem>
          <NavigationMenuTrigger>{t('catalog')}</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid gap-2 p-4 md:w-[400px] lg:w-[500px]">
              <ListItem 
                href={`/${locale}/shop`}
                title={t('shop')}
                icon={<Store className="h-5 w-5" />}
              >
                Browse our complete collection of premium watches
              </ListItem>
              <ListItem 
                href={`/${locale}/categories`}
                title={t('categories')}
                icon={<Layers className="h-5 w-5" />}
              >
                Explore different watch categories and styles
              </ListItem>
              <ListItem 
                href={`/${locale}/brands`}
                title={t('brands')}
                icon={<Tag className="h-5 w-5" />}
              >
                Discover watches from top luxury brands
              </ListItem>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {/* Компания */}
        <NavigationMenuItem>
          <NavigationMenuTrigger>{t('company')}</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid gap-2 p-4 md:w-[400px] lg:w-[500px]">
              <ListItem 
                href={`/${locale}/about`}
                title={t('about')}
                icon={<Info className="h-5 w-5" />}
              >
                Learn about our story and mission
              </ListItem>
              <ListItem 
                href={`/${locale}/contact`}
                title={t('contact')}
                icon={<Mail className="h-5 w-5" />}
              >
                Get in touch with our support team
              </ListItem>
              <ListItem 
                href={`/${locale}/blog`}
                title={t('blog')}
                icon={<BookOpen className="h-5 w-5" />}
              >
                Read our latest news and articles
              </ListItem>
              <ListItem 
                href={`/${locale}/company/old-home-page`}
                title={t('oldHomePage')}
                icon={<BookOpen className="h-5 w-5" />}
              >
                View the legacy homepage version
              </ListItem>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {/* Поддержка */}
        <NavigationMenuItem>
          <NavigationMenuTrigger>{t('support')}</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid gap-2 p-4 md:w-[400px] lg:w-[500px]">
              <ListItem 
                href={`/${locale}/faq`}
                title={t('faq')}
                icon={<HelpCircle className="h-5 w-5" />}
              >
                Find answers to frequently asked questions
              </ListItem>
              <ListItem 
                href={`/${locale}/delivery`}
                title={t('delivery')}
                icon={<Truck className="h-5 w-5" />}
              >
                Shipping options and delivery information
              </ListItem>
              <ListItem 
                href={`/${locale}/payment`}
                title={t('payment')}
                icon={<CreditCard className="h-5 w-5" />}
              >
                Payment methods and secure checkout
              </ListItem>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}

function ListItem({
  title,
  children,
  href,
  icon,
  ...props
}: React.ComponentPropsWithoutRef<"li"> & { 
  href: string
  icon?: React.ReactNode
}) {
  return (
    <li {...props}>
      <NavigationMenuLink asChild>
        <Link 
          href={href}
          className="flex select-none items-start gap-3 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground text-foreground"
        >
          {icon && (
            <div className="mt-0.5 text-muted-foreground shrink-0">
              {icon}
            </div>
          )}
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium leading-none mb-1 text-foreground">{title}</div>
            <p className="text-muted-foreground line-clamp-2 text-sm leading-snug">
              {children}
            </p>
          </div>
        </Link>
      </NavigationMenuLink>
    </li>
  )
}

