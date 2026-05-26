import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Product, CartItem } from './supabase'

type WishlistItem = Product

interface StoreState {
  // Cart
  cart: CartItem[]
  isCartOpen: boolean
  addToCart: (product: Product, quantity?: number) => void
  removeFromCart: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  openCart: () => void
  closeCart: () => void
  cartTotal: () => number
  cartCount: () => number

  // Wishlist
  wishlist: WishlistItem[]
  addToWishlist: (product: Product) => void
  removeFromWishlist: (productId: string) => void
  isInWishlist: (productId: string) => boolean

  // Theme
  theme: 'light' | 'dark'
  toggleTheme: () => void
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      // ─── Cart ───────────────────────────────────────────
      cart: [],
      isCartOpen: false,

      addToCart: (product, quantity = 1) => {
        const cart = get().cart
        const existing = cart.find(item => item.product.id === product.id)
        if (existing) {
          set({
            cart: cart.map(item =>
              item.product.id === product.id
                ? { ...item, quantity: item.quantity + quantity }
                : item
            ),
            isCartOpen: true,
          })
        } else {
          set({ cart: [...cart, { product, quantity }], isCartOpen: true })
        }
      },

      removeFromCart: (productId) => {
        set({ cart: get().cart.filter(item => item.product.id !== productId) })
      },

      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(productId)
          return
        }
        set({
          cart: get().cart.map(item =>
            item.product.id === productId ? { ...item, quantity } : item
          ),
        })
      },

      clearCart: () => set({ cart: [] }),
      openCart: () => set({ isCartOpen: true }),
      closeCart: () => set({ isCartOpen: false }),

      cartTotal: () =>
        get().cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0),

      cartCount: () =>
        get().cart.reduce((sum, item) => sum + item.quantity, 0),

      // ─── Wishlist ───────────────────────────────────────────
      wishlist: [],

      addToWishlist: (product) => {
        if (!get().isInWishlist(product.id)) {
          set({ wishlist: [...get().wishlist, product] })
        }
      },

      removeFromWishlist: (productId) => {
        set({ wishlist: get().wishlist.filter(p => p.id !== productId) })
      },

      isInWishlist: (productId) =>
        get().wishlist.some(p => p.id === productId),

      // ─── Theme ───────────────────────────────────────────
      theme: 'light',

      toggleTheme: () => {
        const newTheme = get().theme === 'light' ? 'dark' : 'light'
        set({ theme: newTheme })
        document.documentElement.classList.toggle('dark', newTheme === 'dark')
        localStorage.setItem('theme', newTheme)
      },
    }),
    {
      name: 'greenroots-store',
      partialize: (state) => ({
        cart: state.cart,
        wishlist: state.wishlist,
        theme: state.theme,
      }),
    }
  )
)
