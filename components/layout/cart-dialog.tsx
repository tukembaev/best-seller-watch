"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { useTranslations, useLocale } from "next-intl"
import { ShoppingCart, Minus, Plus, X, Clock, Shield, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/lib/cart-context"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

interface CartDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

// Mock recently viewed products - в реальном проекте это можно брать из localStorage или контекста
const MOCK_RECENTLY_VIEWED = [
  {
    id: "1",
    name: "Product 1",
    price: 19.99,
    image: "/watches/jacob.png",
  },
  {
    id: "2",
    name: "Product 2",
    price: 19.99,
    image: "/watches/omega.png",
  },
  {
    id: "3",
    name: "Product 3",
    price: 19.99,
    image: "/watches/patek1.png",
  },
]

export function CartDialog({ open, onOpenChange }: CartDialogProps) {
  const t = useTranslations("cart")
  const locale = useLocale()
  const { items, total, updateQuantity, removeItem, addItem } = useCart()

  // Calculate subtotal, tax, and shipping
  const subtotal = total
  const tax = subtotal * 0.08 // 8% tax
  const shipping = subtotal > 0 ? 0 : 0 // Free shipping
  const finalTotal = subtotal + tax + shipping

  const handleIncrement = (productId: string, currentQuantity: number) => {
    updateQuantity(productId, currentQuantity + 1)
  }

  const handleDecrement = (productId: string, currentQuantity: number) => {
    if (currentQuantity > 1) {
      updateQuantity(productId, currentQuantity - 1)
    }
  }

  const handleRemove = (productId: string) => {
    removeItem(productId)
  }

  const handleAddToCart = (product: typeof MOCK_RECENTLY_VIEWED[0]) => {
    addItem({
      id: product.id,
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[440px] h-[90vh] max-h-[820px] p-0 gap-0 overflow-hidden flex flex-col">
        {/* Header */}
        <DialogHeader className="px-5 py-3.5 border-b">
          <DialogTitle className="flex items-center gap-2 text-base font-semibold">
            <ShoppingCart className="h-4 w-4" />
            {t("title")} ({items.length})
          </DialogTitle>
        </DialogHeader>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto px-5">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full py-12">
              <ShoppingCart className="h-16 w-16 text-muted-foreground mb-4" />
              <p className="text-lg font-medium mb-2">{t("emptyCart")}</p>
              <Button
                onClick={() => onOpenChange(false)}
                variant="outline"
                className="mt-4"
                asChild
              >
                <Link href={`/${locale}/shop`}>{t("continueShopping")}</Link>
              </Button>
            </div>
          ) : (
            <>
              {/* Free gift wrapping badge */}
              <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-md px-3 py-2.5 mb-4 mt-4">
                <p className="text-xs text-green-700 dark:text-green-400 flex items-center gap-2 font-medium">
                  <span className="text-base">🎁</span>
                  {t("freeGiftWrapping")}
                </p>
              </div>

              {/* Cart items */}
              <div className="space-y-3 mb-5">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3"
                  >
                    {/* Product image */}
                    <div className="relative w-14 h-14 bg-gray-100 dark:bg-gray-800 rounded-md overflow-hidden flex-shrink-0">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>

                    {/* Product details */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-sm mb-0.5 truncate">
                        {item.name}
                      </h3>
                      {item.variant && (
                        <p className="text-xs text-muted-foreground mb-1.5">
                          {item.variant}
                        </p>
                      )}
                      <p className="text-sm font-semibold mb-2">
                        ${item.price.toFixed(2)}
                      </p>

                      {/* Quantity controls */}
                      <div className="flex items-center gap-1.5">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-6 w-6 rounded-sm"
                          onClick={() =>
                            handleDecrement(item.productId, item.quantity)
                          }
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="text-xs font-medium w-6 text-center">
                          {item.quantity}
                        </span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-6 w-6 rounded-sm"
                          onClick={() =>
                            handleIncrement(item.productId, item.quantity)
                          }
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>

                    {/* Remove button */}
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6 text-muted-foreground hover:text-destructive flex-shrink-0 self-start"
                      onClick={() => handleRemove(item.productId)}
                    >
                      <X className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                ))}
              </div>

              {/* Price breakdown */}
              <div className="space-y-1.5 mb-3 pb-3 border-b">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{t("subtotal")}</span>
                  <span className="font-medium">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{t("tax")}</span>
                  <span className="font-medium">${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{t("shipping")}</span>
                  <span className="font-medium text-green-600 dark:text-green-400">
                    {t("free")}
                  </span>
                </div>
              </div>

              {/* Total */}
              <div className="flex justify-between text-base font-bold mb-3 pb-3 border-b">
                <span>{t("total")}</span>
                <span>${finalTotal.toFixed(2)}</span>
              </div>

              {/* Express checkout */}
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium">
                  {t("expressCheckout")}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-1.5 h-8 text-xs"
                >
                  <Zap className="h-3.5 w-3.5" />
                  {t("express")}
                </Button>
              </div>

              {/* Checkout button */}
              <Button
                className="w-full mb-3 h-11 font-semibold"
                size="lg"
                asChild
                onClick={() => onOpenChange(false)}
              >
                <Link href={`/${locale}/checkout`}>{t("viewCartCheckout")}</Link>
              </Button>

              {/* Delivery info */}
              <div className="flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground mb-1.5">
                <Clock className="h-3 w-3" />
                <span>{t("estimatedDelivery")}</span>
              </div>

              {/* Security info */}
              <div className="flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground mb-5">
                <div className="flex items-center gap-0.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-600 dark:bg-green-400" />
                </div>
                <span>{t("secureCheckout")}</span>
              </div>

              {/* Recently viewed */}
              <div className="mb-4 pb-4">
                <h3 className="font-semibold text-xs mb-3">
                  {t("recentlyViewed")}
                </h3>
                <div className="grid grid-cols-3 gap-2.5">
                  {MOCK_RECENTLY_VIEWED.map((product) => (
                    <div
                      key={product.id}
                      className="flex flex-col"
                    >
                      <div className="relative w-full aspect-square bg-gray-100 dark:bg-gray-800 rounded-md overflow-hidden mb-1.5">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <p className="text-[10px] text-center mb-0.5 truncate w-full font-medium">
                        {product.name}
                      </p>
                      <p className="text-xs font-bold mb-1.5 text-center">
                        ${product.price.toFixed(2)}
                      </p>
                      <Button
                        size="sm"
                        variant="outline"
                        className="w-full text-[10px] h-6 font-medium"
                        onClick={() => handleAddToCart(product)}
                      >
                        {t("addToCart")}
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}

