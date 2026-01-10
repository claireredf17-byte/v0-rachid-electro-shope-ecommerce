import { HeroSection } from "@/components/hero-section"
import { CategoryGrid } from "@/components/category-grid"
import { ProductGrid } from "@/components/product-grid"
import { FeaturedProducts } from "@/components/featured-products"
import { mockProducts } from "@/lib/mock-data"

export default function Home() {
  const featuredProducts = mockProducts.filter((p) => p.featured)
  const newProducts = mockProducts.filter((p) => p.is_new).slice(0, 8)

  return (
    <main className="min-h-screen">
      <HeroSection />
      <CategoryGrid />
      <FeaturedProducts products={featuredProducts} />
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold mb-8">Nouveautés</h2>
        <ProductGrid products={newProducts} />
      </section>
    </main>
  )
}
