import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Eye } from "lucide-react"
import { formatPrice, formatDate } from "@/lib/format"

const mockOrders = [
  {
    id: 1,
    customer_name: "Ahmed El Mansouri",
    total_amount: 1299.99,
    status: "pending",
    created_at: new Date().toISOString(),
  },
  {
    id: 2,
    customer_name: "Fatima Zahra",
    total_amount: 2499.99,
    status: "confirmed",
    created_at: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: 3,
    customer_name: "Youssef Ben Ali",
    total_amount: 549.99,
    status: "shipped",
    created_at: new Date(Date.now() - 172800000).toISOString(),
  },
  {
    id: 4,
    customer_name: "Khadija Idrissi",
    total_amount: 899.99,
    status: "delivered",
    created_at: new Date(Date.now() - 259200000).toISOString(),
  },
]

const statusColors: Record<string, string> = {
  pending: "bg-yellow-500",
  confirmed: "bg-blue-500",
  shipped: "bg-purple-500",
  delivered: "bg-success",
  cancelled: "bg-danger",
}

const statusLabels: Record<string, string> = {
  pending: "En attente",
  confirmed: "Confirmée",
  shipped: "Expédiée",
  delivered: "Livrée",
  cancelled: "Annulée",
}

export function OrdersTable() {
  return (
    <div className="border rounded-lg bg-background">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>Client</TableHead>
            <TableHead>Montant</TableHead>
            <TableHead>Statut</TableHead>
            <TableHead>Date</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {mockOrders.map((order) => (
            <TableRow key={order.id}>
              <TableCell className="font-mono">#{order.id}</TableCell>
              <TableCell className="font-medium">{order.customer_name}</TableCell>
              <TableCell className="font-semibold">{formatPrice(order.total_amount)}</TableCell>
              <TableCell>
                <Badge className={statusColors[order.status]}>{statusLabels[order.status]}</Badge>
              </TableCell>
              <TableCell className="text-muted-foreground">{formatDate(order.created_at)}</TableCell>
              <TableCell className="text-right">
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Eye className="h-4 w-4" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
