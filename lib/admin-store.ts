"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { Product, Category } from "./types"
import { mockProducts, mockCategories } from "./mock-data"

interface AdminState {
  products: Product[]
  categories: Category[]
  addProduct: (product: Omit<Product, "id">) => void
  updateProduct: (id: number, product: Partial<Product>) => void
  deleteProduct: (id: number) => void
  addCategory: (category: Omit<Category, "id">) => void
  updateCategory: (id: number, category: Partial<Category>) => void
  deleteCategory: (id: number) => void
}

export const useAdminStore = create<AdminState>()(
  persist(
    (set, get) => ({
      products: mockProducts,
      categories: mockCategories,

      addProduct: (product) => {
        const newId = Math.max(...get().products.map((p) => p.id), 0) + 1
        set((state) => ({
          products: [...state.products, { ...product, id: newId }],
        }))
      },

      updateProduct: (id, product) => {
        set((state) => ({
          products: state.products.map((p) => (p.id === id ? { ...p, ...product } : p)),
        }))
      },

      deleteProduct: (id) => {
        set((state) => ({
          products: state.products.filter((p) => p.id !== id),
        }))
      },

      addCategory: (category) => {
        const newId = Math.max(...get().categories.map((c) => c.id), 0) + 1
        set((state) => ({
          categories: [...state.categories, { ...category, id: newId }],
        }))
      },

      updateCategory: (id, category) => {
        set((state) => ({
          categories: state.categories.map((c) => (c.id === id ? { ...c, ...category } : c)),
        }))
      },

      deleteCategory: (id) => {
        set((state) => ({
          categories: state.categories.filter((c) => c.id !== id),
        }))
      },
    }),
    {
      name: "admin-storage",
    },
  ),
)
