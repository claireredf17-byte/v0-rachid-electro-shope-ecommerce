import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, Home, ShoppingBag } from "lucide-react"

export default function CheckoutSuccessPage() {
  return (
    <main className="min-h-screen bg-muted/30 flex items-center justify-center">
      <Card className="max-w-lg mx-4">
        <CardContent className="p-12 text-center">
          <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-12 w-12 text-success" />
          </div>
          <h1 className="text-3xl font-bold mb-4">Commande envoyée!</h1>
          <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
            Votre commande a été envoyée avec succès via WhatsApp. Notre équipe vous contactera très bientôt pour
            confirmer votre commande et organiser la livraison.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-primary hover:bg-primary-dark">
              <Link href="/">
                <Home className="mr-2 h-4 w-4" />
                Retour à l{"'"}accueil
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="bg-transparent">
              <Link href="/products">
                <ShoppingBag className="mr-2 h-4 w-4" />
                Continuer mes achats
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </main>
  )
}
