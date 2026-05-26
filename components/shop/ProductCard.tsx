'use client'
import Link from 'next/link'
import { Heart, ShoppingCart, Star, MapPin, Leaf } from 'lucide-react'
import { useStore } from '@/lib/store'
import type { Product } from '@/lib/supabase'
import toast from 'react-hot-toast'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist } = useStore()
  const inWishlist = isInWishlist(product.id)

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    if (!product.in_stock) return
    addToCart(product)
    toast.success(`${product.name} added to cart 🛒`)
  }

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault()
    if (inWishlist) {
      removeFromWishlist(product.id)
      toast('Removed from wishlist', { icon: '💔' })
    } else {
      addToWishlist(product)
      toast.success('Added to wishlist 💚')
    }
  }

  const discount = product.compare_price
    ? Math.round(((product.compare_price - product.price) / product.compare_price) * 100)
    : 0

  return (
    <Link href={`/shop/${product.slug}`} className="product-card card group block">
      {/* Image */}
      <div className="relative overflow-hidden aspect-square bg-sage-50">
        <img
          src={product.images?.[0] || 'https://images.unsplash.com/photo-1570913149827-d2ac84ab3f9a?w=400&h=400&fit=crop'}
          alt={product.name}
          className="product-img w-full h-full object-cover transition-transform duration-500"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.is_organic && (
            <span className="badge-organic">
              <Leaf className="w-3 h-3" /> Organic
            </span>
          )}
          {product.is_seasonal && (
            <span className="badge-seasonal">⏰ Seasonal</span>
          )}
          {discount > 0 && (
            <span className="badge-hot">🔥 {discount}% OFF</span>
          )}
        </div>

        {/* Wishlist button */}
        <button
          onClick={handleWishlist}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
            inWishlist
              ? 'bg-red-50 text-red-500'
              : 'bg-white/80 text-sage-400 opacity-0 group-hover:opacity-100'
          } hover:scale-110 active:scale-95 shadow-sm`}
          aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart className={`w-4 h-4 ${inWishlist ? 'fill-red-500' : ''}`} />
        </button>

        {/* Out of stock overlay */}
        {!product.in_stock && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <span className="bg-white text-forest-800 font-semibold text-sm px-4 py-2 rounded-full">Out of Stock</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Category */}
        <p className="text-xs text-sage-500 dark:text-sage-400 mb-1 uppercase tracking-wide font-medium">{product.category}</p>

        {/* Name */}
        <h3 className="font-semibold text-forest-800 dark:text-forest-100 leading-tight mb-1 line-clamp-2 group-hover:text-forest-600 dark:group-hover:text-forest-300 transition-colors">
          {product.name}
        </h3>

        {/* Location */}
        {product.growing_location && (
          <div className="flex items-center gap-1 text-xs text-sage-500 dark:text-sage-400 mb-2">
            <MapPin className="w-3 h-3" />
            {product.growing_location}
          </div>
        )}

        {/* Rating (static for now) */}
        <div className="flex items-center gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className={`w-3.5 h-3.5 ${i < 4 ? 'star-filled fill-current' : 'star-empty'}`} />
          ))}
          <span className="text-xs text-sage-500 dark:text-sage-400 ml-1">(24)</span>
        </div>

        {/* Price + Cart */}
        <div className="flex items-center justify-between">
          <div>
            <span className="font-bold text-forest-800 dark:text-forest-100 text-lg">₹{product.price}</span>
            {product.compare_price && (
              <span className="text-sm text-sage-400 line-through ml-2">₹{product.compare_price}</span>
            )}
            {product.weight && (
              <span className="text-xs text-sage-400 block">per {product.weight}</span>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            disabled={!product.in_stock}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
              product.in_stock
                ? 'bg-forest-600 text-white hover:bg-forest-700 active:scale-95 hover:scale-110'
                : 'bg-sage-200 text-sage-400 cursor-not-allowed'
            }`}
            aria-label="Add to cart"
          >
            <ShoppingCart className="w-4 h-4" />
          </button>
        </div>
      </div>
    </Link>
  )
}
