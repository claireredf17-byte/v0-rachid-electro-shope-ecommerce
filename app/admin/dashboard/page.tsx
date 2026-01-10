import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { mockProducts } from "@/lib/mock-data"
import { Package, ShoppingCart, TrendingUp, Users } from "lucide-react"
import { DashboardCharts } from "@/components/admin/dashboard-charts"
import { RecentOrders } from "@/components/admin/recent-orders"

export default function AdminDashboardPage() {
  const totalProducts = mockProducts.length
  const totalStock = mockProducts.reduce((sum, p) => sum + p.stock, 0)
  const lowStockProducts = mockProducts.filter((p) => p.stock < 10).length
  const totalValue = mockProducts.reduce((sum, p) => sum + p.price * p.stock, 0)

  const stats = [
    {
      title: "Total Produits",
      value: totalProducts.toString(),
      icon: Package,
      description: `${lowStockProducts} en stock faible`,
    },
    {
      title: "Stock Total",
      value: totalStock.toString(),
      icon: ShoppingCart,
      description: "Unités disponibles",
    },
    {
      title: "Valeur Inventaire",
      value: `${(totalValue / 1000).toFixed(1)}k €`,
      icon: TrendingUp,
      description: "+12% ce mois",
    },
    {
      title: "Commandes",
      value: "24",
      icon: Users,
      description: "Cette semaine",
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Tableau de bord</h1>
        <p className="text-muted-foreground">Vue d{"'"}ensemble de votre boutique</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <DashboardCharts />
        <RecentOrders />
      </div>
    </div>
  )
}
