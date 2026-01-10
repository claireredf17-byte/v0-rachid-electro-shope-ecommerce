import type { Metadata } from "next"
import { UserProfile } from "@/components/profile/user-profile"
import { OrderHistory } from "@/components/profile/order-history"
import { WishlistSection } from "@/components/profile/wishlist-section"

export const metadata: Metadata = {
  title: "Mon Profil - RachidElectroShop",
  description: "Gérez votre profil et vos commandes",
}

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Mon Compte</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <UserProfile />
          </div>

          <div className="lg:col-span-2 space-y-8">
            <OrderHistory />
            <WishlistSection />
          </div>
        </div>
      </div>
    </div>
  )
}
