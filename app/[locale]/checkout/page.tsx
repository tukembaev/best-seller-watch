"use client"

import { useTranslations } from "next-intl"
import { useCart } from "@/lib/cart-context"
import Image from "next/image"
import { Minus, Plus, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState } from "react"
import { useRouter } from "next/navigation"

export default function CheckoutPage() {
  const t = useTranslations("checkout")
  const { items, total, updateQuantity, removeItem } = useCart()
  const router = useRouter()
  
  const [couponCode, setCouponCode] = useState("")
  const [paymentMethod, setPaymentMethod] = useState("creditCard")
  const [isProcessing, setIsProcessing] = useState(false)
  
  // Form states
  const [nameOnCard, setNameOnCard] = useState("")
  const [cardNumber, setCardNumber] = useState("")
  const [expirationMonth, setExpirationMonth] = useState("")
  const [expirationYear, setExpirationYear] = useState("")
  const [cvv, setCvv] = useState("")

  // Calculate totals
  const subtotal = total
  const shippingCost = 599.00
  const discount = 50.00
  const totalPayable = subtotal + shippingCost - discount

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

  const handlePlaceOrder = async () => {
    setIsProcessing(true)
    // Simulate order processing
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsProcessing(false)
    // Redirect to success page or show success message
    alert("Order placed successfully!")
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <h1 className="text-3xl md:text-4xl font-bold mb-8 text-center">
        {t("pageTitle")}
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
        {/* Shopping Cart Section */}
        <div>
          <h2 className="text-2xl font-bold mb-6">{t("shoppingCart")}</h2>
          
          <div className="bg-card rounded-lg border shadow-sm overflow-hidden">
            {/* Table Header */}
            <div className="bg-muted/50 px-4 py-3 border-b">
              <div className="grid grid-cols-12 gap-4 font-semibold text-sm">
                <div className="col-span-5">{t("product")}</div>
                <div className="col-span-3 text-center">{t("quantity")}</div>
                <div className="col-span-3 text-right">{t("price")}</div>
                <div className="col-span-1"></div>
              </div>
            </div>

            {/* Cart Items */}
            <div className="divide-y">
              {items.map((item) => (
                <div key={item.id} className="px-4 py-4">
                  <div className="grid grid-cols-12 gap-4 items-center">
                    {/* Product Info */}
                    <div className="col-span-5">
                      <div className="flex gap-3 items-start">
                        <div className="relative w-16 h-16 bg-muted rounded-md overflow-hidden flex-shrink-0">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-sm line-clamp-2">
                            {item.name}
                          </h3>
                          {item.variant && (
                            <p className="text-xs text-muted-foreground mt-1">
                              {item.variant}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Quantity Controls */}
                    <div className="col-span-3 flex items-center justify-center gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8 rounded-sm"
                        onClick={() => handleDecrement(item.productId, item.quantity)}
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </Button>
                      <span className="text-sm font-medium w-8 text-center">
                        {item.quantity}
                      </span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8 rounded-sm"
                        onClick={() => handleIncrement(item.productId, item.quantity)}
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </Button>
                    </div>

                    {/* Price */}
                    <div className="col-span-3 text-right">
                      <span className="font-semibold">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>

                    {/* Remove Button */}
                    <div className="col-span-1 flex justify-end">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-muted-foreground hover:text-destructive"
                        onClick={() => handleRemove(item.productId)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Coupon Code */}
            <div className="px-4 py-4 border-t bg-muted/30">
              <div className="space-y-2">
                <Label className="font-semibold">{t("couponCode")}</Label>
                <p className="text-xs text-muted-foreground">
                  {t("couponPlaceholder")}
                </p>
                <div className="flex gap-2">
                  <Input
                    placeholder={t("couponPlaceholder")}
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="flex-1"
                  />
                  <Button variant="default" className="px-6">
                    {t("applyCoupon")}
                  </Button>
                </div>
              </div>
            </div>

            {/* Totals */}
            <div className="px-4 py-4 border-t space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">{t("subtotal")}</span>
                <span className="font-medium">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">{t("shippingCost")}</span>
                <span className="font-medium">${shippingCost.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">{t("discount")}</span>
                <span className="font-medium text-green-600">-${discount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold pt-2 border-t">
                <span>{t("totalPayable")}</span>
                <span>${totalPayable.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Info Section */}
        <div>
          <h2 className="text-2xl font-bold mb-6">{t("paymentInfo")}</h2>
          
          <div className="bg-card rounded-lg border shadow-sm p-6">
            <div className="space-y-6">
              {/* Payment Method Selection */}
              <div className="space-y-3">
                <Label className="text-base font-semibold">{t("paymentInfo")}</Label>
                
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="creditCard"
                      checked={paymentMethod === "creditCard"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-4 h-4"
                    />
                    <span>{t("paymentMethods.creditCard")}</span>
                  </label>
                  
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="paypal"
                      checked={paymentMethod === "paypal"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-4 h-4"
                    />
                    <span>{t("paymentMethods.paypal")}</span>
                  </label>
                  
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cashOnDelivery"
                      checked={paymentMethod === "cashOnDelivery"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-4 h-4"
                    />
                    <span>{t("paymentMethods.cashOnDelivery")}</span>
                  </label>
                </div>
              </div>

              {/* Credit Card Form */}
              {paymentMethod === "creditCard" && (
                <div className="space-y-4 pt-4 border-t">
                  <div className="space-y-2">
                    <Label htmlFor="nameOnCard">{t("nameOnCard")}:</Label>
                    <Input
                      id="nameOnCard"
                      placeholder="John Doe"
                      value={nameOnCard}
                      onChange={(e) => setNameOnCard(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cardNumber">{t("cardNumber")}</Label>
                    <Input
                      id="cardNumber"
                      placeholder="0000 0000 0000 1235"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      maxLength={19}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="expirationDate">{t("expirationDate")}:</Label>
                      <div className="flex gap-2">
                        <Input
                          id="expirationMonth"
                          placeholder="25"
                          value={expirationMonth}
                          onChange={(e) => setExpirationMonth(e.target.value)}
                          maxLength={2}
                          className="w-16"
                        />
                        <Input
                          id="expirationYear"
                          placeholder="2027"
                          value={expirationYear}
                          onChange={(e) => setExpirationYear(e.target.value)}
                          maxLength={4}
                          className="flex-1"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="cvv">{t("cvv")}</Label>
                      <Input
                        id="cvv"
                        placeholder="248"
                        value={cvv}
                        onChange={(e) => setCvv(e.target.value)}
                        maxLength={3}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Place Order Button */}
              <Button
                className="w-full h-12 text-base font-semibold mt-6"
                size="lg"
                onClick={handlePlaceOrder}
                disabled={isProcessing || items.length === 0}
              >
                {isProcessing ? t("processing") : t("placeOrder")}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

