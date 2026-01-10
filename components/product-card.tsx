"use client"

import type React from "react"
import Link from "next/link"
import { Star, ShoppingCart, Heart } from "lucide-react"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { formatPrice } from "@/lib/format"
import type { Product } from "@/lib/types"
import { useCartStore } from "@/lib/cart-store"
import { useToast } from "@/hooks/use-toast"
import { BuyButtonModal } from "@/components/buy-button-modal"
import { useLanguage } from "@/lib/i18n"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem)
  const { toast } = useToast()
  const { t, language } = useLanguage()
  const isRTL = language === "ar"

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    addItem(product)
    toast({
      title: language === "ar" ? "تمت الإضافة إلى السلة" : language === "en" ? "Added to cart" : "Ajouté au panier",
      description:
        language === "ar"
          ? `تمت إضافة ${product.name} إلى سلتك`
          : language === "en"
            ? `${product.name} has been added to your cart`
            : `${product.name} a été ajouté à votre panier`,
    })
  }

  return (
    <Link href={`/product/${product.slug}`}>
      <Card
        className="group overflow-hidden smooth-hover hover:shadow-xl cursor-pointer h-full flex flex-col"
        dir={isRTL ? "rtl" : "ltr"}
      >
        <div className="relative overflow-hidden bg-muted aspect-square">
          <img
            src={product.image_url || "/placeholder.svg"}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 smooth-hover"
          />
          {product.discount_percentage && product.discount_percentage > 0 && (
            <Badge className={`absolute top-3 ${isRTL ? "right-3" : "left-3"} bg-accent text-white`}>
              -{product.discount_percentage}%
            </Badge>
          )}
          {product.is_new && (
            <Badge className={`absolute top-3 ${isRTL ? "left-3" : "right-3"} bg-success text-white`}>{t("new")}</Badge>
          )}
          <Button
            variant="ghost"
            size="icon"
            className={`absolute top-3 ${isRTL ? "left-3" : "right-3"} opacity-0 group-hover:opacity-100 smooth-hover bg-background/80 hover:bg-background`}
            onClick={(e) => {
              e.preventDefault()
            }}
          >
            <Heart className="h-4 w-4" />
          </Button>
        </div>

        <CardContent className="p-4 flex-grow">
          <h3 className="font-semibold mb-2 line-clamp-2 group-hover:text-primary smooth-hover">{product.name}</h3>
          <div className={`flex items-center gap-1 mb-2 ${isRTL ? "flex-row-reverse" : ""}`}>
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium">{product.rating}</span>
            <span className="text-sm text-muted-foreground">({product.reviews_count})</span>
          </div>
          <div className={`flex items-center gap-2 ${isRTL ? "flex-row-reverse" : ""}`}>
            <span className="text-2xl font-bold text-primary">{formatPrice(product.price)}</span>
            {product.original_price && product.original_price > product.price && (
              <span className="text-sm text-muted-foreground line-through">{formatPrice(product.original_price)}</span>
            )}
          </div>
        </CardContent>

        <CardFooter className="p-4 pt-0 gap-2">
          <Button
            onClick={handleAddToCart}
            variant="outline"
            className="flex-1 bg-transparent"
            disabled={product.stock === 0}
          >
            <ShoppingCart className={`h-4 w-4 ${isRTL ? "ml-2" : "mr-2"}`} />
            {t("cart")}
          </Button>
          <div className="flex-1" onClick={(e) => e.preventDefault()}>
            <BuyButtonModal product={product} compact />
          </div>
        </CardFooter>
      </Card>
    </Link>
  )
}
