"use client"

import { useCartStore } from "@/lib/cart-store"
import { formatPrice } from "@/lib/format"
import { ShoppingCart, Trash2, Plus, Minus, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export default function CartPage() {
  const { items, updateQuantity, removeItem, getTotalPrice } = useCartStore()

  const subtotal = getTotalPrice()
  const shipping = subtotal > 0 ? (subtotal > 500 ? 0 : 50) : 0
  const total = subtotal + shipping

  return (
    <main className="min-h-screen bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Panier d{"'"}achat</h1>
          <p className="text-muted-foreground">{items.length} article(s) dans votre panier</p>
        </div>

        {items.length === 0 ? (
          <Card className="text-center py-16">
            <CardContent>
              <ShoppingCart className="h-24 w-24 text-muted-foreground mx-auto mb-6" />
              <h2 className="text-2xl font-bold mb-4">Votre panier est vide</h2>
              <p className="text-muted-foreground mb-8">Commencez vos achats dès maintenant!</p>
              <Button asChild size="lg" className="bg-primary hover:bg-primary-dark">
                <Link href="/products">Voir les produits</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              <Button asChild variant="ghost" className="mb-4">
                <Link href="/products">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Continuer mes achats
                </Link>
              </Button>

              {items.map((item) => (
                <Card key={item.product.id}>
                  <CardContent className="p-6">
                    <div className="flex gap-6">
                      <div className="w-32 h-32 bg-muted rounded-lg overflow-hidden flex-shrink-0">
                        <img
                          src={item.product.image_url || "/placeholder.svg"}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex-grow">
                        <div className="flex justify-between items-start mb-2">
                          <Link href={`/product/${item.product.slug}`}>
                            <h3 className="font-semibold text-lg hover:text-primary smooth-hover">
                              {item.product.name}
                            </h3>
                          </Link>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-danger hover:text-danger hover:bg-danger/10"
                            onClick={() => removeItem(item.product.id)}
                          >
                            <Trash2 className="h-5 w-5" />
                          </Button>
                        </div>

                        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{item.product.description}</p>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-9 w-9 bg-transparent"
                              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            >
                              <Minus className="h-4 w-4" />
                            </Button>
                            <span className="w-12 text-center font-medium text-lg">{item.quantity}</span>
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-9 w-9 bg-transparent"
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                              disabled={item.quantity >= item.product.stock}
                            >
                              <Plus className="h-4 w-4" />
                            </Button>
                          </div>

                          <div className="text-right">
                            <p className="text-2xl font-bold text-primary">
                              {formatPrice(item.product.price * item.quantity)}
                            </p>
                            <p className="text-sm text-muted-foreground">{formatPrice(item.product.price)} / unité</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="lg:col-span-1">
              <Card className="sticky top-20">
                <CardHeader>
                  <CardTitle>Résumé de la commande</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between text-lg">
                    <span className="text-muted-foreground">Sous-total</span>
                    <span className="font-semibold">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-lg">
                    <span className="text-muted-foreground">Livraison</span>
                    <span className="font-semibold">{shipping === 0 ? "Gratuite" : formatPrice(shipping)}</span>
                  </div>
                  {subtotal > 0 && subtotal < 500 && (
                    <p className="text-sm text-muted-foreground bg-muted/50 p-3 rounded-lg">
                      Ajoutez {formatPrice(500 - subtotal)} pour la livraison gratuite
                    </p>
                  )}
                  <div className="border-t pt-4">
                    <div className="flex justify-between text-2xl font-bold">
                      <span>Total</span>
                      <span className="text-primary">{formatPrice(total)}</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button asChild className="w-full bg-success hover:bg-success/90 text-lg py-6" size="lg">
                    <Link href="/checkout">Commander sur WhatsApp</Link>
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
