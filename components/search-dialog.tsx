"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { SearchIcon } from "lucide-react"
import { mockProducts } from "@/lib/mock-data"
import { formatPrice } from "@/lib/format"
import Link from "next/link"

interface SearchDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function SearchDialog({ open, onOpenChange }: SearchDialogProps) {
  const [query, setQuery] = useState("")
  const router = useRouter()

  const filteredProducts = query
    ? mockProducts
        .filter(
          (product) =>
            product.name.toLowerCase().includes(query.toLowerCase()) ||
            (product.description && product.description.toLowerCase().includes(query.toLowerCase())),
        )
        .slice(0, 5)
    : []

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query)}`)
      onOpenChange(false)
      setQuery("")
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Rechercher des produits</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSearch}>
          <div className="relative">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Rechercher..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-10"
              autoFocus
            />
          </div>
        </form>

        {filteredProducts.length > 0 && (
          <div className="mt-4 space-y-2">
            <p className="text-sm text-muted-foreground mb-2">{filteredProducts.length} résultats</p>
            {filteredProducts.map((product) => (
              <Link
                key={product.id}
                href={`/product/${product.slug}`}
                onClick={() => {
                  onOpenChange(false)
                  setQuery("")
                }}
                className="flex gap-3 p-3 rounded-lg hover:bg-muted smooth-hover"
              >
                <div className="w-16 h-16 bg-muted rounded-lg overflow-hidden flex-shrink-0">
                  <img
                    src={product.image_url || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-grow">
                  <h4 className="font-medium line-clamp-1">{product.name}</h4>
                  <p className="text-sm text-muted-foreground line-clamp-1">{product.description}</p>
                  <p className="text-primary font-semibold mt-1">{formatPrice(product.price)}</p>
                </div>
              </Link>
            ))}

            {query && (
              <button
                onClick={() => {
                  router.push(`/search?q=${encodeURIComponent(query)}`)
                  onOpenChange(false)
                  setQuery("")
                }}
                className="w-full text-center text-sm text-primary hover:underline py-2"
              >
                Voir tous les résultats
              </button>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
