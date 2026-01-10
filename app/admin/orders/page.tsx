import { OrdersTable } from "@/components/admin/orders-table"

export default function AdminOrdersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Commandes</h1>
        <p className="text-muted-foreground">Gérer les commandes clients</p>
      </div>

      <OrdersTable />
    </div>
  )
}
