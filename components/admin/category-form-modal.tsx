"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { X, Upload } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useAdminStore } from "@/lib/admin-store"
import type { Category } from "@/lib/types"

interface CategoryFormModalProps {
  open: boolean
  onClose: () => void
  category?: Category
}

export function CategoryFormModal({ open, onClose, category }: CategoryFormModalProps) {
  const { addCategory, updateCategory } = useAdminStore()
  const isEditing = !!category

  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    description: "",
    image_url: "",
  })

  useEffect(() => {
    if (category) {
      setFormData({
        name: category.name,
        slug: category.slug,
        description: category.description || "",
        image_url: category.image_url || "",
      })
    } else {
      setFormData({
        name: "",
        slug: "",
        description: "",
        image_url: "",
      })
    }
  }, [category])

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (isEditing && category) {
      updateCategory(category.id, formData)
    } else {
      addCategory(formData)
    }

    onClose()
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-background border rounded-2xl shadow-2xl max-w-lg w-full">
        <div className="border-b p-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">{isEditing ? "Modifier la catégorie" : "Ajouter une catégorie"}</h2>
            <p className="text-sm text-muted-foreground mt-1">
              {isEditing ? "Modifiez les informations de la catégorie" : "Créez une nouvelle catégorie"}
            </p>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <Label htmlFor="name">Nom de la catégorie *</Label>
            <Input id="name" value={formData.name} onChange={handleNameChange} placeholder="Smartphones" required />
          </div>

          <div>
            <Label htmlFor="slug">Slug (URL)</Label>
            <Input
              id="slug"
              value={formData.slug}
              onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
              placeholder="smartphones"
            />
          </div>

          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Description de la catégorie..."
              rows={3}
            />
          </div>

          <div>
            <Label htmlFor="image_url">URL de l'image</Label>
            <Input
              id="image_url"
              value={formData.image_url}
              onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
              placeholder="https://..."
            />
          </div>

          {formData.image_url ? (
            <div className="aspect-video rounded-lg overflow-hidden border bg-muted">
              <img
                src={formData.image_url || "/placeholder.svg"}
                alt="Preview"
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="aspect-video rounded-lg border-2 border-dashed flex items-center justify-center text-muted-foreground">
              <div className="text-center">
                <Upload className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">Entrez une URL d'image</p>
              </div>
            </div>
          )}

          <div className="pt-4 flex justify-end gap-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Annuler
            </Button>
            <Button type="submit" className="bg-primary hover:bg-primary/90">
              {isEditing ? "Enregistrer" : "Ajouter"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
