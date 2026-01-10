"use client"

import { Button } from "@/components/ui/button"
import type { Order } from "@/lib/types"
import { formatPrice } from "@/lib/format"
import { Download, Printer, CheckCircle } from "lucide-react"

interface OrderInvoiceProps {
  order: Order
}

const statusLabels = {
  pending: "En attente",
  confirmed: "Confirmée",
  delivered: "Livrée",
  cancelled: "Annulée",
}

export function OrderInvoice({ order }: OrderInvoiceProps) {
  const handlePrint = () => {
    window.print()
  }

  const handleDownload = () => {
    // In production, generate PDF
    alert("Téléchargement de la facture...")
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Actions */}
      <div className="flex gap-4 mb-6 print:hidden">
        <Button onClick={handlePrint} variant="outline">
          <Printer className="mr-2 h-4 w-4" />
          Imprimer
        </Button>
        <Button onClick={handleDownload} variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Télécharger PDF
        </Button>
      </div>

      {/* Invoice */}
      <div className="bg-card border rounded-2xl p-8 shadow-lg">
        {/* Header */}
        <div className="flex justify-between items-start mb-8 pb-8 border-b">
          <div>
            <h1 className="text-3xl font-bold mb-2">RachidElectroShop</h1>
            <p className="text-muted-foreground">
              Email: claireredf17@gmail.com
              <br />
              Tél: 0690703342
            </p>
          </div>
          <div className="text-right">
            <h2 className="text-2xl font-bold mb-2">FACTURE</h2>
            <p className="text-muted-foreground">
              N° {order.id}
              <br />
              {new Date(order.createdAt).toLocaleDateString("fr-FR")}
            </p>
          </div>
        </div>

        {/* Customer Info */}
        <div className="mb-8">
          <h3 className="font-semibold mb-2">Informations client:</h3>
          <div className="bg-muted/30 rounded-lg p-4">
            <p className="font-medium">{order.customerInfo.name}</p>
            <p className="text-sm text-muted-foreground">{order.customerInfo.email}</p>
            <p className="text-sm text-muted-foreground">{order.customerInfo.phone}</p>
            <p className="text-sm text-muted-foreground mt-2">{order.customerInfo.address}</p>
          </div>
        </div>

        {/* Order Status */}
        <div className="mb-8 flex items-center gap-2 bg-primary/10 text-primary px-4 py-3 rounded-lg">
          <CheckCircle className="h-5 w-5" />
          <span className="font-semibold">Statut: {statusLabels[order.status]}</span>
        </div>

        {/* Items */}
        <div className="mb-8">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3">Produit</th>
                <th className="text-center py-3">Quantité</th>
                <th className="text-right py-3">Prix unitaire</th>
                <th className="text-right py-3">Total</th>
              </tr>
            </thead>
            <tbody>
              {order.items.map((item, idx) => (
                <tr key={idx} className="border-b">
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={item.product.images[0] || "/placeholder.svg"}
                        alt={item.product.name}
                        className="w-12 h-12 object-cover rounded"
                      />
                      <span className="font-medium">{item.product.name}</span>
                    </div>
                  </td>
                  <td className="text-center">{item.quantity}</td>
                  <td className="text-right">{formatPrice(item.product.price)}</td>
                  <td className="text-right font-semibold">{formatPrice(item.product.price * item.quantity)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Totals */}
        <div className="flex justify-end">
          <div className="w-80 space-y-2">
            <div className="flex justify-between text-sm">
              <span>Sous-total:</span>
              <span>{formatPrice(order.total - 30)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Livraison:</span>
              <span>{order.total >= 500 ? "Gratuite" : formatPrice(30)}</span>
            </div>
            <div className="flex justify-between text-lg font-bold border-t pt-2">
              <span>Total:</span>
              <span className="text-primary">{formatPrice(order.total)}</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>Merci pour votre commande chez RachidElectroShop!</p>
          <p className="mt-2">Pour toute question, contactez-nous au 0690703342</p>
        </div>
      </div>
    </div>
  )
}
