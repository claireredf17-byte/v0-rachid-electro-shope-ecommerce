import type { Metadata } from "next"
import { OrderInvoice } from "@/components/order/order-invoice"
import { notFound } from "next/navigation"
import { mockOrders } from "@/lib/mock-data"

interface OrderPageProps {
  params: {
    id: string
  }
}

export async function generateMetadata({ params }: OrderPageProps): Promise<Metadata> {
  return {
    title: `Commande #${params.id} - RachidElectroShop`,
    description: "Détails et facture de votre commande",
  }
}

export default function OrderPage({ params }: OrderPageProps) {
  const order = mockOrders.find((o) => o.id === params.id)

  if (!order) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 py-12">
      <div className="container mx-auto px-4">
        <OrderInvoice order={order} />
      </div>
    </div>
  )
}
