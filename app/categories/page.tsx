import Link from "next/link"
import { mockCategories, mockProducts } from "@/lib/mock-data"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function CategoriesPage() {
  return (
    <main className="min-h-screen">
      <div className="bg-gradient-to-br from-primary/10 via-background to-accent/10 py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Catégories</h1>
          <p className="text-lg text-muted-foreground">Explorez nos produits par catégorie</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockCategories.map((category) => {
            const productCount = mockProducts.filter((p) => p.category_id === category.id).length

            return (
              <Card key={category.id} className="group overflow-hidden hover:shadow-xl smooth-hover cursor-pointer">
                <div className="aspect-video relative overflow-hidden bg-muted">
                  <img
                    src={category.image_url || "/placeholder.svg"}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 smooth-hover"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-primary smooth-hover">{category.name}</h3>
                  <p className="text-muted-foreground mb-4">{category.description}</p>
                  <p className="text-sm text-muted-foreground mb-4">{productCount} produits</p>
                  <Button
                    asChild
                    variant="outline"
                    className="w-full group-hover:bg-primary group-hover:text-white bg-transparent"
                  >
                    <Link href={`/category/${category.slug}`}>
                      Voir les produits
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </main>
  )
}
