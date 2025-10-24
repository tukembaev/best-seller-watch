"use client"

import * as React from "react"
import { useTranslations } from "next-intl"
import { ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/lib/cart-context"
import { CartDialog } from "./cart-dialog"

export function CartButton() {
  const t = useTranslations('nav')
  const { itemsCount } = useCart()
  const [isDialogOpen, setIsDialogOpen] = React.useState(false)
  
  const cartItemsCount = itemsCount
  
  return (
    <>
      <Button 
        variant="ghost" 
        size="icon" 
        className="relative h-9 w-9 sm:h-10 sm:w-10"
        onClick={() => setIsDialogOpen(true)}
      >
        <ShoppingCart className="h-5 w-5" />
        {cartItemsCount > 0 && (
          <Badge 
            variant="destructive" 
            className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
          >
            {cartItemsCount > 9 ? "9+" : cartItemsCount}
          </Badge>
        )}
        <span className="sr-only">{t('cart')}</span>
      </Button>
      
      <CartDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} />
    </>
  )
}

