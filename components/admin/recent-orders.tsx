import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { formatPrice } from "@/lib/format"

const recentOrders = [
  { id: 1, customer: "Ahmed El Mansouri", amount: 1299.99, status: "pending" },
  { id: 2, customer: "Fatima Zahra", amount: 2499.99, status: "confirmed" },
  { id: 3, customer: "Youssef Ben Ali", amount: 549.99, status: "shipped" },
]

const statusColors: Record<string, string> = {
  pending: "bg-yellow-500",
  confirmed: "bg-blue-500",
  shipped: "bg-purple-500",
}

const statusLabels: Record<string, string> = {
  pending: "En attente",
  confirmed: "Confirmée",
  shipped: "Expédiée",
}

export function RecentOrders() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Commandes récentes</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentOrders.map((order) => (
            <div key={order.id} className="flex items-center justify-between pb-4 border-b last:border-0 last:pb-0">
              <div>
                <p className="font-medium">{order.customer}</p>
                <p className="text-sm text-muted-foreground">Commande #{order.id}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold">{formatPrice(order.amount)}</p>
                <Badge className={`${statusColors[order.status]} text-xs mt-1`}>{statusLabels[order.status]}</Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
