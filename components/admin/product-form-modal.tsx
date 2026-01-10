"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { X, ImagePlus, Trash2, Upload } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useAdminStore } from "@/lib/admin-store"
import type { Product } from "@/lib/types"

interface ProductFormModalProps {
  open: boolean
  onClose: () => void
  product?: Product
}

export function ProductFormModal({ open, onClose, product }: ProductFormModalProps) {
  const { categories, addProduct, updateProduct } = useAdminStore()
  const isEditing = !!product

  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    description: "",
    price: 0,
    original_price: 0,
    discount_percentage: 0,
    category_id: 1,
    stock: 0,
    rating: 4.5,
    reviews_count: 0,
    image_url: "",
    images: [] as string[],
    featured: false,
    is_new: false,
  })

  const [newImageUrl, setNewImageUrl] = useState("")

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        slug: product.slug,
        description: product.description,
        price: product.price,
        original_price: product.original_price || 0,
        discount_percentage: product.discount_percentage || 0,
        category_id: product.category_id,
        stock: product.stock,
        rating: product.rating,
        reviews_count: product.reviews_count,
        image_url: product.image_url || "",
        images: product.images || [],
        featured: product.featured,
        is_new: product.is_new,
      })
    } else {
      setFormData({
        name: "",
        slug: "",
        description: "",
        price: 0,
        original_price: 0,
        discount_percentage: 0,
        category_id: categories[0]?.id || 1,
        stock: 0,
        rating: 4.5,
        reviews_count: 0,
        image_url: "",
        images: [],
        featured: false,
        is_new: false,
      })
    }
  }, [product, categories])

  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")
  }

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.value
    setFormData({
      ...formData,
      name,
      slug: generateSlug(name),
    })
  }

  const handleAddImage = () => {
    if (newImageUrl.trim()) {
      setFormData({
        ...formData,
        images: [...formData.images, newImageUrl.trim()],
        image_url: formData.image_url || newImageUrl.trim(),
      })
      setNewImageUrl("")
    }
  }

  const handleRemoveImage = (index: number) => {
    const newImages = formData.images.filter((_, i) => i !== index)
    setFormData({
      ...formData,
      images: newImages,
      image_url: newImages[0] || "",
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const productData = {
      ...formData,
      original_price: formData.original_price || undefined,
      discount_percentage: formData.discount_percentage || undefined,
    }

    if (isEditing && product) {
      updateProduct(product.id, productData)
    } else {
      addProduct(productData)
    }

    onClose()
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-background border rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        <div className="sticky top-0 bg-background border-b p-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">{isEditing ? "Modifier le produit" : "Ajouter un produit"}</h2>
            <p className="text-sm text-muted-foreground mt-1">
              {isEditing ? "Modifiez les informations du produit" : "Remplissez les informations du nouveau produit"}
            </p>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="overflow-y-auto flex-1 p-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Nom du produit *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={handleNameChange}
                  placeholder="iPhone 15 Pro Max"
                  required
                />
              </div>

              <div>
                <Label htmlFor="slug">Slug (URL)</Label>
                <Input
                  id="slug"
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  placeholder="iphone-15-pro-max"
                />
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Description détaillée du produit..."
                  rows={4}
                />
              </div>

              <div>
                <Label htmlFor="category">Catégorie *</Label>
                <Select
                  value={formData.category_id.toString()}
                  onValueChange={(value) => setFormData({ ...formData, category_id: Number(value) })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner une catégorie" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category.id} value={category.id.toString()}>
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="price">Prix (MAD) *</Label>
                  <Input
                    id="price"
                    type="number"
                    step="0.01"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="original_price">Prix original</Label>
                  <Input
                    id="original_price"
                    type="number"
                    step="0.01"
                    value={formData.original_price}
                    onChange={(e) => setFormData({ ...formData, original_price: Number(e.target.value) })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="stock">Stock *</Label>
                  <Input
                    id="stock"
                    type="number"
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="discount">Réduction (%)</Label>
                  <Input
                    id="discount"
                    type="number"
                    value={formData.discount_percentage}
                    onChange={(e) => setFormData({ ...formData, discount_percentage: Number(e.target.value) })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="rating">Note</Label>
                  <Input
                    id="rating"
                    type="number"
                    step="0.1"
                    min="0"
                    max="5"
                    value={formData.rating}
                    onChange={(e) => setFormData({ ...formData, rating: Number(e.target.value) })}
                  />
                </div>
                <div>
                  <Label htmlFor="reviews_count">Avis</Label>
                  <Input
                    id="reviews_count"
                    type="number"
                    value={formData.reviews_count}
                    onChange={(e) => setFormData({ ...formData, reviews_count: Number(e.target.value) })}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between py-2">
                <Label htmlFor="featured" className="cursor-pointer">
                  Produit vedette
                </Label>
                <Switch
                  id="featured"
                  checked={formData.featured}
                  onCheckedChange={(checked) => setFormData({ ...formData, featured: checked })}
                />
              </div>

              <div className="flex items-center justify-between py-2">
                <Label htmlFor="is_new" className="cursor-pointer">
                  Nouveau produit
                </Label>
                <Switch
                  id="is_new"
                  checked={formData.is_new}
                  onCheckedChange={(checked) => setFormData({ ...formData, is_new: checked })}
                />
              </div>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t">
            <Label className="mb-3 block">Images du produit</Label>

            <div className="flex gap-2 mb-4">
              <Input
                placeholder="URL de l'image (https://...)"
                value={newImageUrl}
                onChange={(e) => setNewImageUrl(e.target.value)}
              />
              <Button type="button" variant="outline" onClick={handleAddImage}>
                <ImagePlus className="h-4 w-4 mr-2" />
                Ajouter
              </Button>
            </div>

            {formData.images.length > 0 ? (
              <div className="grid grid-cols-4 gap-4">
                {formData.images.map((image, index) => (
                  <div key={index} className="relative group aspect-square rounded-lg overflow-hidden border bg-muted">
                    <img
                      src={image || "/placeholder.svg"}
                      alt={`Image ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveImage(index)}
                      className="absolute top-1 right-1 p-1 bg-destructive text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                    {index === 0 && (
                      <span className="absolute bottom-1 left-1 text-xs bg-primary text-white px-2 py-0.5 rounded">
                        Principal
                      </span>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="border-2 border-dashed rounded-lg p-8 text-center text-muted-foreground">
                <Upload className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">Ajoutez des URLs d'images pour ce produit</p>
              </div>
            )}
          </div>

          <div className="mt-6 pt-6 border-t flex justify-end gap-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Annuler
            </Button>
            <Button type="submit" className="bg-primary hover:bg-primary/90">
              {isEditing ? "Enregistrer les modifications" : "Ajouter le produit"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
