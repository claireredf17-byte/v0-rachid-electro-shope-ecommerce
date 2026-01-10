"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useCartStore } from "@/lib/cart-store"
import { formatPrice } from "@/lib/format"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { MessageCircle, ShoppingBag } from "lucide-react"

export default function CheckoutPage() {
  const router = useRouter()
  const { items, getTotalPrice, clearCart } = useCartStore()
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    notes: "",
  })

  const subtotal = getTotalPrice()
  const shipping = subtotal > 500 ? 0 : 50
  const total = subtotal + shipping

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Build WhatsApp message
    let message = `🛒 *Nouvelle Commande - RachidElectroShop*\n\n`
    message += `👤 *Client:* ${formData.name}\n`
    message += `📱 *Téléphone:* ${formData.phone}\n`
    if (formData.email) message += `📧 *Email:* ${formData.email}\n`
    if (formData.address) message += `📍 *Adresse:* ${formData.address}\n`
    message += `\n*Produits:*\n`

    items.forEach((item, index) => {
      message += `\n${index + 1}. ${item.product.name}\n`
      message += `   Quantité: ${item.quantity}\n`
      message += `   Prix unitaire: ${formatPrice(item.product.price)}\n`
      message += `   Sous-total: ${formatPrice(item.product.price * item.quantity)}\n`
    })

    message += `\n*Résumé:*\n`
    message += `Sous-total: ${formatPrice(subtotal)}\n`
    message += `Livraison: ${shipping === 0 ? "Gratuite" : formatPrice(shipping)}\n`
    message += `*Total: ${formatPrice(total)}*\n`

    if (formData.notes) {
      message += `\n📝 *Notes:* ${formData.notes}\n`
    }

    // WhatsApp phone number (replace with actual number)
    const whatsappNumber = "212600000000" // Replace with your WhatsApp number
    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`

    // Clear cart and redirect
    clearCart()
    window.open(whatsappUrl, "_blank")

    // Redirect to success page
    router.push("/checkout/success")
  }

  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-muted/30 flex items-center justify-center">
        <Card className="max-w-md text-center">
          <CardContent className="p-12">
            <ShoppingBag className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-4">Votre panier est vide</h2>
            <p className="text-muted-foreground mb-6">Ajoutez des produits pour passer une commande</p>
            <Button asChild>
              <a href="/products">Voir les produits</a>
            </Button>
          </CardContent>
        </Card>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Finaliser la commande</h1>
          <p className="text-muted-foreground">Complétez vos informations pour passer commande via WhatsApp</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Informations de livraison</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">
                      Nom complet <span className="text-danger">*</span>
                    </Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Votre nom complet"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">
                      Numéro de téléphone <span className="text-danger">*</span>
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+212 6XX XXX XXX"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email (optionnel)</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="votre@email.com"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">Adresse de livraison (optionnel)</Label>
                    <Textarea
                      id="address"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      placeholder="Votre adresse complète"
                      rows={3}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="notes">Notes supplémentaires (optionnel)</Label>
                    <Textarea
                      id="notes"
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      placeholder="Instructions de livraison, préférences, etc."
                      rows={3}
                    />
                  </div>

                  <Button type="submit" className="w-full bg-success hover:bg-success/90 text-lg py-6" size="lg">
                    <MessageCircle className="mr-2 h-5 w-5" />
                    Envoyer la commande via WhatsApp
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-1">
            <Card className="sticky top-20">
              <CardHeader>
                <CardTitle>Résumé de la commande</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {items.map((item) => (
                    <div key={item.product.id} className="flex gap-3 pb-3 border-b">
                      <div className="w-16 h-16 bg-muted rounded-lg overflow-hidden flex-shrink-0">
                        <img
                          src={item.product.image_url || "/placeholder.svg"}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-grow">
                        <h4 className="font-medium text-sm line-clamp-1">{item.product.name}</h4>
                        <p className="text-sm text-muted-foreground">Qté: {item.quantity}</p>
                        <p className="text-sm font-semibold text-primary">
                          {formatPrice(item.product.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-2 pt-4 border-t">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Sous-total</span>
                    <span className="font-semibold">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Livraison</span>
                    <span className="font-semibold">{shipping === 0 ? "Gratuite" : formatPrice(shipping)}</span>
                  </div>
                  <div className="flex justify-between text-xl font-bold pt-2 border-t">
                    <span>Total</span>
                    <span className="text-primary">{formatPrice(total)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </main>
  )
}
