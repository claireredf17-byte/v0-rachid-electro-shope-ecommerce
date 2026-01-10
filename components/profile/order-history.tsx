"use client"

import { Package, Clock, CheckCircle, XCircle } from "lucide-react"
import { mockOrders } from "@/lib/mock-data"
import { formatPrice } from "@/lib/format"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const statusIcons = {
  pending: <Clock className="h-5 w-5 text-yellow-500" />,
  confirmed: <CheckCircle className="h-5 w-5 text-blue-500" />,
  delivered: <CheckCircle className="h-5 w-5 text-green-500" />,
  cancelled: <XCircle className="h-5 w-5 text-red-500" />,
}

const statusLabels = {
  pending: "En attente",
  confirmed: "Confirmée",
  delivered: "Livrée",
  cancelled: "Annulée",
}

export function OrderHistory() {
  return (
    <div className="bg-card border rounded-2xl p-6 shadow-lg">
      <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
        <Package className="h-5 w-5" />
        Mes Commandes
      </h2>

      <div className="space-y-4">
        {mockOrders.map((order) => (
          <div key={order.id} className="border rounded-lg p-4 hover:bg-muted/50 transition-colors">
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  {statusIcons[order.status]}
                  <span className="font-semibold">Commande #{order.id}</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  {new Date(order.createdAt).toLocaleDateString("fr-FR", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              </div>
              <div className="text-right">
                <p className="font-bold text-lg">{formatPrice(order.total)}</p>
                <p className="text-sm text-muted-foreground">{statusLabels[order.status]}</p>
              </div>
            </div>

            <div className="space-y-2 mb-3">
              {order.items.map((item, idx) => (
                <div key={idx} className="text-sm flex justify-between">
                  <span>
                    {item.product.name} x{item.quantity}
                  </span>
                  <span className="text-muted-foreground">{formatPrice(item.product.price * item.quantity)}</span>
                </div>
              ))}
            </div>

            <Link href={`/order/${order.id}`}>
              <Button variant="outline" size="sm" className="w-full bg-transparent">
                Voir les détails
              </Button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}
