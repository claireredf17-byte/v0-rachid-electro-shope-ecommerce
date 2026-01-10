"use client"

import { Suspense, useState } from "react"
import { useAdminStore } from "@/lib/admin-store"
import { Button } from "@/components/ui/button"
import { Plus, Search, Edit, Trash2, ImagePlus } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { formatPrice } from "@/lib/format"
import { ProductFormModal } from "@/components/admin/product-form-modal"
import { DeleteConfirmModal } from "@/components/admin/delete-confirm-modal"
import type { Product } from "@/lib/types"

function ProductsContent() {
  const { products, categories, deleteProduct } = useAdminStore()
  const [searchQuery, setSearchQuery] = useState("")
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [deletingProduct, setDeletingProduct] = useState<Product | null>(null)

  const filteredProducts = products.filter((product) => product.name.toLowerCase().includes(searchQuery.toLowerCase()))

  const getCategoryName = (categoryId: number) => {
    return categories.find((c) => c.id === categoryId)?.name || "Non classé"
  }

  const handleDelete = () => {
    if (deletingProduct) {
      deleteProduct(deletingProduct.id)
      setDeletingProduct(null)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold mb-2">Produits</h1>
          <p className="text-muted-foreground">Gérer votre catalogue de produits ({products.length} produits)</p>
        </div>
        <Button onClick={() => setIsAddModalOpen(true)} className="bg-primary hover:bg-primary/90">
          <Plus className="mr-2 h-4 w-4" />
          Ajouter un produit
        </Button>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Rechercher un produit..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div className="border rounded-lg bg-background overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="w-20">Image</TableHead>
              <TableHead>Nom</TableHead>
              <TableHead>Catégorie</TableHead>
              <TableHead>Prix</TableHead>
              <TableHead>Stock</TableHead>
              <TableHead>Statut</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredProducts.map((product) => (
              <TableRow key={product.id} className="hover:bg-muted/30">
                <TableCell>
                  <div className="w-14 h-14 bg-muted rounded-lg overflow-hidden border">
                    {product.image_url ? (
                      <img
                        src={product.image_url || "/placeholder.svg"}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <ImagePlus className="h-5 w-5 text-muted-foreground" />
                      </div>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <div>
                    <p className="font-medium">{product.name}</p>
                    <p className="text-xs text-muted-foreground line-clamp-1">{product.description}</p>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline">{getCategoryName(product.category_id)}</Badge>
                </TableCell>
                <TableCell>
                  <div>
                    <p className="font-semibold text-primary">{formatPrice(product.price)}</p>
                    {product.original_price && (
                      <p className="text-xs text-muted-foreground line-through">
                        {formatPrice(product.original_price)}
                      </p>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={product.stock < 10 ? "destructive" : product.stock < 30 ? "secondary" : "outline"}>
                    {product.stock} en stock
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {product.featured && <Badge className="bg-amber-500 text-white text-xs">Vedette</Badge>}
                    {product.is_new && <Badge className="bg-green-500 text-white text-xs">Nouveau</Badge>}
                    {product.discount_percentage && product.discount_percentage > 0 && (
                      <Badge className="bg-red-500 text-white text-xs">-{product.discount_percentage}%</Badge>
                    )}
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 hover:bg-primary/10 hover:text-primary"
                      onClick={() => setEditingProduct(product)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 hover:bg-destructive/10 hover:text-destructive"
                      onClick={() => setDeletingProduct(product)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
            {filteredProducts.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} className="h-32 text-center text-muted-foreground">
                  Aucun produit trouvé
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <ProductFormModal open={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />

      <ProductFormModal
        open={!!editingProduct}
        onClose={() => setEditingProduct(null)}
        product={editingProduct || undefined}
      />

      <DeleteConfirmModal
        open={!!deletingProduct}
        onClose={() => setDeletingProduct(null)}
        onConfirm={handleDelete}
        title="Supprimer le produit"
        description={`Êtes-vous sûr de vouloir supprimer "${deletingProduct?.name}" ? Cette action est irréversible.`}
      />
    </div>
  )
}

export default function AdminProductsPage() {
  return (
    <Suspense fallback={null}>
      <ProductsContent />
    </Suspense>
  )
}
