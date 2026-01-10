"use client"

import { Heart } from "lucide-react"
import { ProductCard } from "@/components/product-card"
import { mockProducts } from "@/lib/mock-data"

export function WishlistSection() {
  // In real app, this would come from state/database
  const wishlistItems = mockProducts.slice(0, 3)

  return (
    <div className="bg-card border rounded-2xl p-6 shadow-lg">
      <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
        <Heart className="h-5 w-5 text-red-500" />
        Ma Liste de Souhaits
      </h2>

      {wishlistItems.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {wishlistItems.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <Heart className="h-16 w-16 text-muted-foreground/50 mx-auto mb-4" />
          <p className="text-muted-foreground">Votre liste de souhaits est vide</p>
        </div>
      )}
    </div>
  )
}
