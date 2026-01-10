"use client"

import type React from "react"
import { ShoppingCart, Trash2, Plus, Minus } from "lucide-react"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetFooter } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { useCartStore } from "@/lib/cart-store"
import { formatPrice } from "@/lib/format"
import Link from "next/link"
import { useLanguage } from "@/lib/i18n"

export function CartSheet({ children }: { children: React.ReactNode }) {
  const { items, updateQuantity, removeItem, getTotalPrice } = useCartStore()
  const { t, language } = useLanguage()
  const isRTL = language === "ar"

  return (
    <Sheet>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent className="w-full sm:max-w-lg" side={isRTL ? "left" : "right"}>
        <SheetHeader>
          <SheetTitle className={`flex items-center gap-2 ${isRTL ? "flex-row-reverse" : ""}`}>
            <ShoppingCart className="h-5 w-5" />
            {t("yourCart")} ({items.length})
          </SheetTitle>
        </SheetHeader>

        <div className="flex flex-col h-full" dir={isRTL ? "rtl" : "ltr"}>
          <div className="flex-grow overflow-auto py-6 space-y-4">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-12">
                <ShoppingCart className="h-16 w-16 text-muted-foreground mb-4" />
                <p className="text-lg font-medium mb-2">{t("emptyCart")}</p>
                <p className="text-muted-foreground">
                  {language === "ar"
                    ? "أضف منتجات للبدء"
                    : language === "en"
                      ? "Add products to get started"
                      : "Ajoutez des produits pour commencer"}
                </p>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.product.id}
                  className={`flex gap-4 p-4 border rounded-lg ${isRTL ? "flex-row-reverse" : ""}`}
                >
                  <div className="w-20 h-20 bg-muted rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={item.product.image_url || "/placeholder.svg"}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-grow">
                    <h4 className="font-medium line-clamp-2 mb-2">{item.product.name}</h4>
                    <p className="text-primary font-bold mb-2">{formatPrice(item.product.price)}</p>
                    <div className={`flex items-center gap-2 ${isRTL ? "flex-row-reverse" : ""}`}>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-7 w-7 bg-transparent"
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="w-8 text-center font-medium">{item.quantity}</span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-7 w-7 bg-transparent"
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className={`h-7 w-7 ${isRTL ? "mr-auto" : "ml-auto"} text-danger`}
                        onClick={() => removeItem(item.product.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {items.length > 0 && (
            <SheetFooter className="border-t pt-4">
              <div className="w-full space-y-4">
                <div className={`flex justify-between text-lg font-bold ${isRTL ? "flex-row-reverse" : ""}`}>
                  <span>{t("total")}</span>
                  <span className="text-primary">{formatPrice(getTotalPrice())}</span>
                </div>
                <Button asChild className="w-full bg-success hover:bg-success/90" size="lg">
                  <Link href="/checkout">
                    {language === "ar"
                      ? "اطلب عبر واتساب"
                      : language === "en"
                        ? "Order on WhatsApp"
                        : "Commander sur WhatsApp"}
                  </Link>
                </Button>
              </div>
            </SheetFooter>
          )}
        </div>
      </SheetContent>
    </Sheet>
  )
}
