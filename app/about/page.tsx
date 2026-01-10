import { Card, CardContent } from "@/components/ui/card"
import { Shield, Truck, Phone, Clock } from "lucide-react"

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <div className="bg-gradient-to-br from-primary/10 via-background to-accent/10 py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">À propos de RachidElectroShop</h1>
          <p className="text-lg text-muted-foreground">Votre partenaire de confiance pour l{"'"}électronique</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto space-y-8">
          <section>
            <h2 className="text-2xl font-bold mb-4">Notre Mission</h2>
            <p className="text-muted-foreground leading-relaxed">
              RachidElectroShop est votre destination de confiance pour les dernières technologies et produits
              électroniques au Maroc. Nous nous engageons à offrir des produits de qualité aux meilleurs prix avec un
              service client exceptionnel.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-6">Pourquoi nous choisir?</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardContent className="p-6">
                  <Shield className="h-10 w-10 text-primary mb-4" />
                  <h3 className="font-semibold text-lg mb-2">Produits Authentiques</h3>
                  <p className="text-muted-foreground">100% originaux avec garantie officielle constructeur</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <Truck className="h-10 w-10 text-primary mb-4" />
                  <h3 className="font-semibold text-lg mb-2">Livraison Rapide</h3>
                  <p className="text-muted-foreground">Livraison en 24-48h partout au Maroc</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <Phone className="h-10 w-10 text-primary mb-4" />
                  <h3 className="font-semibold text-lg mb-2">Support Client</h3>
                  <p className="text-muted-foreground">Équipe disponible via WhatsApp pour vous assister</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <Clock className="h-10 w-10 text-primary mb-4" />
                  <h3 className="font-semibold text-lg mb-2">Retours Faciles</h3>
                  <p className="text-muted-foreground">14 jours pour retourner ou échanger</p>
                </CardContent>
              </Card>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Contactez-nous</h2>
            <div className="space-y-2 text-muted-foreground">
              <p>
                <strong>Téléphone:</strong> +212 6XX XXX XXX
              </p>
              <p>
                <strong>Email:</strong> contact@rachidelectro.ma
              </p>
              <p>
                <strong>Adresse:</strong> Casablanca, Maroc
              </p>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
