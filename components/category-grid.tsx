import Link from "next/link"
import { mockCategories } from "@/lib/mock-data"
import { Card } from "@/components/ui/card"

export function CategoryGrid() {
  return (
    <section className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Explorez par Catégorie</h2>
        <p className="text-muted-foreground text-lg">Trouvez exactement ce que vous cherchez</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {mockCategories.map((category) => (
          <Link key={category.id} href={`/category/${category.slug}`}>
            <Card className="p-6 hover:shadow-lg smooth-hover hover:scale-105 cursor-pointer group">
              <div className="aspect-square relative mb-4 rounded-lg overflow-hidden bg-muted">
                <img
                  src={category.image_url || "/placeholder.svg"}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 smooth-hover"
                />
              </div>
              <h3 className="font-semibold text-center group-hover:text-primary smooth-hover">{category.name}</h3>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  )
}
