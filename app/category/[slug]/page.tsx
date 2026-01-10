import { notFound } from "next/navigation"
import { ProductGrid } from "@/components/product-grid"
import { mockProducts, mockCategories } from "@/lib/mock-data"

interface CategoryPageProps {
  params: Promise<{
    slug: string
  }>
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params
  const category = mockCategories.find((c) => c.slug === slug)

  if (!category) {
    notFound()
  }

  const products = mockProducts.filter((p) => p.category_id === category.id)

  return (
    <main className="min-h-screen">
      <div className="bg-gradient-to-br from-primary/10 via-background to-accent/10 py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">{category.name}</h1>
          <p className="text-lg text-muted-foreground">{category.description}</p>
          <p className="text-sm text-muted-foreground mt-2">{products.length} produits disponibles</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <ProductGrid products={products} />
      </div>
    </main>
  )
}
