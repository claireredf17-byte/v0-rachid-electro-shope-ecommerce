import { notFound } from "next/navigation"
import { ProductDetails } from "@/components/product-details"
import { RelatedProducts } from "@/components/related-products"
import { mockProducts } from "@/lib/mock-data"

interface ProductPageProps {
  params: Promise<{
    slug: string
  }>
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params
  const product = mockProducts.find((p) => p.slug === slug)

  if (!product) {
    notFound()
  }

  const relatedProducts = mockProducts
    .filter((p) => p.category_id === product.category_id && p.id !== product.id)
    .slice(0, 4)

  return (
    <main className="min-h-screen">
      <ProductDetails product={product} />
      {relatedProducts.length > 0 && <RelatedProducts products={relatedProducts} />}
    </main>
  )
}
