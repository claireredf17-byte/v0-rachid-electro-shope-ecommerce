"use client"

import { useState } from "react"
import { ProductGrid } from "@/components/product-grid"
import { mockProducts, mockCategories } from "@/lib/mock-data"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [sortBy, setSortBy] = useState<string>("featured")

  let filteredProducts = mockProducts

  if (selectedCategory !== "all") {
    filteredProducts = filteredProducts.filter(
      (p) => p.category_id === mockCategories.find((c) => c.slug === selectedCategory)?.id,
    )
  }

  filteredProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price
      case "price-high":
        return b.price - a.price
      case "rating":
        return b.rating - a.rating
      case "newest":
        return b.is_new ? 1 : -1
      default:
        return b.featured ? 1 : -1
    }
  })

  return (
    <main className="min-h-screen">
      <div className="bg-gradient-to-br from-primary/10 via-background to-accent/10 py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Tous les Produits</h1>
          <p className="text-lg text-muted-foreground">Découvrez notre catalogue complet</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-wrap gap-4 mb-8">
          <div className="flex-grow max-w-xs">
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger>
                <SelectValue placeholder="Catégorie" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes les catégories</SelectItem>
                {mockCategories.map((category) => (
                  <SelectItem key={category.id} value={category.slug}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex-grow max-w-xs">
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger>
                <SelectValue placeholder="Trier par" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">En vedette</SelectItem>
                <SelectItem value="newest">Plus récents</SelectItem>
                <SelectItem value="price-low">Prix croissant</SelectItem>
                <SelectItem value="price-high">Prix décroissant</SelectItem>
                <SelectItem value="rating">Meilleures notes</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {(selectedCategory !== "all" || sortBy !== "featured") && (
            <Button
              variant="outline"
              onClick={() => {
                setSelectedCategory("all")
                setSortBy("featured")
              }}
            >
              Réinitialiser
            </Button>
          )}
        </div>

        <p className="text-sm text-muted-foreground mb-6">{filteredProducts.length} produits trouvés</p>

        <ProductGrid products={filteredProducts} />
      </div>
    </main>
  )
}
