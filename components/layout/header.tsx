"use client"

import { useState } from "react"
import { ThemeToggle } from "@/components/theme-toggle"
import { LanguageToggle } from "@/components/language-toggle"
import { Logo } from "./logo"
import { MainNavigation } from "./main-navigation"
import { CartButton } from "./cart-button"
import { UserMenu } from "./user-menu"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { MobileNavigation } from "./mobile-navigation"


export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 sm:h-16 items-center justify-between px-4 sm:px-6">
        {/* Mobile Menu Button - только на мобильных */}
        <div className="flex items-center gap-2 lg:hidden">
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="h-9 w-9">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] sm:w-[350px]">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <MobileNavigation onClose={() => setMobileMenuOpen(false)} />
            </SheetContent>
          </Sheet>
          <Logo />
        </div>

        {/* Desktop: Logo + Navigation */}
        <div className="hidden lg:flex items-center gap-6">
          <Logo />
          <MainNavigation />
        </div>

        {/* Right side: Cart, Language, Theme Toggle, User Avatar */}
        <div className="flex items-center gap-1 sm:gap-2">
          <CartButton />
          <div className="hidden sm:flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle />
          </div>
          <UserMenu />
        </div>
      </div>
    </header>
  )
}
