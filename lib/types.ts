export interface Category {
  id: number
  name: string
  slug: string
  description?: string
  image_url?: string
  created_at?: string
}

export interface Product {
  id: number
  name: string
  slug: string
  description?: string
  price: number
  original_price?: number
  discount_percentage?: number
  category_id: number
  stock: number
  rating: number
  reviews_count: number
  image_url?: string
  images?: string[]
  featured: boolean
  is_new: boolean
  created_at?: string
  updated_at?: string
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface Order {
  id: string
  items: CartItem[]
  total: number
  status: "pending" | "confirmed" | "delivered" | "cancelled"
  createdAt: string
  customerInfo: {
    name: string
    email: string
    phone: string
    address: string
  }
}

export interface OrderItem {
  id?: number
  order_id?: number
  product_id: number
  product_name: string
  product_price: number
  quantity: number
  subtotal: number
}
