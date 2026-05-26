import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// ─── Types ───────────────────────────────────────────────
export type Product = {
  id: string
  name: string
  slug: string
  description: string
  price: number
  compare_price?: number
  images: string[]
  category: string
  subcategory?: string
  stock: number
  in_stock: boolean
  is_organic: boolean
  is_featured: boolean
  is_seasonal: boolean
  weight?: string
  growing_location?: string
  nutritional_info?: string
  care_instructions?: string
  tags: string[]
  created_at: string
  updated_at: string
}

export type CartItem = {
  product: Product
  quantity: number
}

export type Order = {
  id: string
  user_id?: string
  customer_name: string
  customer_email: string
  customer_phone: string
  address: string
  city: string
  state: string
  pincode: string
  items: CartItem[]
  subtotal: number
  shipping: number
  total: number
  payment_method: 'razorpay' | 'cod'
  payment_status: 'pending' | 'paid' | 'failed'
  order_status: 'placed' | 'confirmed' | 'packed' | 'shipped' | 'delivered' | 'cancelled'
  razorpay_order_id?: string
  razorpay_payment_id?: string
  notes?: string
  created_at: string
  updated_at: string
}

export type BlogPost = {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  image: string
  author: string
  category: string
  tags: string[]
  published: boolean
  created_at: string
}

export type Review = {
  id: string
  product_id: string
  user_name: string
  rating: number
  comment: string
  verified_purchase: boolean
  created_at: string
}
