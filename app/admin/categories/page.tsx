"use client"

import { Suspense, useState } from "react"
import { useAdminStore } from "@/lib/admin-store"
import { Button } from "@/components/ui/button"
import { Plus, Search, Edit, Trash2, ImagePlus, Package } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { CategoryFormModal } from "@/components/admin/category-form-modal"
import { DeleteConfirmModal } from "@/components/admin/delete-confirm-modal"
import type { Category } from "@/lib/types"

function CategoriesContent() {
  const { categories, products, deleteCategory } = useAdminStore()
  const [searchQuery, setSearchQuery] = useState("")
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [editingCategory, setEditingCategory] = useState<Category | null>(null)
  const [deletingCategory, setDeletingCategory] = useState<Category | null>(null)

  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const getProductCount = (categoryId: number) => {
    return products.filter((p) => p.category_id === categoryId).length
  }

  const handleDelete = () => {
    if (deletingCategory) {
      deleteCategory(deletingCategory.id)
      setDeletingCategory(null)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold mb-2">Catégories</h1>
          <p className="text-muted-foreground">Gérer vos catégories de produits ({categories.length} catégories)</p>
        </div>
        <Button onClick={() => setIsAddModalOpen(true)} className="bg-primary hover:bg-primary/90">
          <Plus className="mr-2 h-4 w-4" />
          Ajouter une catégorie
        </Button>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Rechercher une catégorie..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCategories.map((category) => (
          <div
            key={category.id}
            className="bg-background border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 group"
          >
            <div className="aspect-video relative bg-muted overflow-hidden">
              {category.image_url ? (
                <img
                  src={category.image_url || "/placeholder.svg"}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10">
                  <ImagePlus className="h-12 w-12 text-muted-foreground" />
                </div>
              )}
              <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button
                  size="icon"
                  variant="secondary"
                  className="h-8 w-8 bg-background/90 backdrop-blur-sm"
                  onClick={() => setEditingCategory(category)}
                >
                  <Edit className="h-4 w-4" />
                </Button>
                <Button
                  size="icon"
                  variant="secondary"
                  className="h-8 w-8 bg-background/90 backdrop-blur-sm hover:bg-destructive hover:text-white"
                  onClick={() => setDeletingCategory(category)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-lg">{category.name}</h3>
                <Badge variant="outline" className="gap-1">
                  <Package className="h-3 w-3" />
                  {getProductCount(category.id)}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground line-clamp-2">
                {category.description || "Aucune description"}
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                Slug: <code className="bg-muted px-1 py-0.5 rounded">{category.slug}</code>
              </p>
            </div>
          </div>
        ))}
      </div>

      {filteredCategories.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          <Package className="h-12 w-12 mx-auto mb-4 opacity-50" />
          <p>Aucune catégorie trouvée</p>
        </div>
      )}

      <CategoryFormModal open={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />

      <CategoryFormModal
        open={!!editingCategory}
        onClose={() => setEditingCategory(null)}
        category={editingCategory || undefined}
      />

      <DeleteConfirmModal
        open={!!deletingCategory}
        onClose={() => setDeletingCategory(null)}
        onConfirm={handleDelete}
        title="Supprimer la catégorie"
        description={`Êtes-vous sûr de vouloir supprimer "${deletingCategory?.name}" ? Cette action est irréversible. Les produits de cette catégorie ne seront pas supprimés.`}
      />
    </div>
  )
}

export default function AdminCategoriesPage() {
  return (
    <Suspense fallback={null}>
      <CategoriesContent />
    </Suspense>
  )
}
