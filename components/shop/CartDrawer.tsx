'use client'
import { X, ShoppingCart, Plus, Minus, Trash2, ArrowRight } from 'lucide-react'
import { useStore } from '@/lib/store'
import Link from 'next/link'

export default function CartDrawer() {
  const { cart, isCartOpen, closeCart, updateQuantity, removeFromCart, cartTotal } = useStore()
  const total = cartTotal()

  return (
    <>
      {/* Backdrop */}
      {isCartOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm" onClick={closeCart} />
      )}

      {/* Drawer */}
      <div className={`cart-drawer transition-transform duration-300 ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-sage-100 dark:border-forest-800">
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-forest-600" />
            <h2 className="font-display font-semibold text-xl text-forest-800 dark:text-forest-100">Your Cart</h2>
            {cart.length > 0 && (
              <span className="bg-forest-100 dark:bg-forest-800 text-forest-700 dark:text-forest-300 text-xs font-medium px-2 py-0.5 rounded-full">
                {cart.reduce((s, i) => s + i.quantity, 0)} items
              </span>
            )}
          </div>
          <button onClick={closeCart} className="p-2 rounded-full hover:bg-sage-100 dark:hover:bg-forest-800 transition-colors">
            <X className="w-5 h-5 text-sage-500" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-16">
              <div className="text-6xl mb-4">🛒</div>
              <h3 className="font-semibold text-forest-800 dark:text-forest-100 mb-2">Your cart is empty</h3>
              <p className="text-sage-500 dark:text-sage-400 text-sm mb-6">Add some organic goodness to get started!</p>
              <button onClick={closeCart} className="btn-primary">
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map(item => (
                <div key={item.product.id} className="flex gap-4 bg-sage-50 dark:bg-forest-800 rounded-2xl p-4">
                  <img
                    src={item.product.images?.[0] || '/images/placeholder.jpg'}
                    alt={item.product.name}
                    className="w-16 h-16 object-cover rounded-xl"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-forest-800 dark:text-forest-100 text-sm line-clamp-2">{item.product.name}</h4>
                    {item.product.weight && (
                      <p className="text-xs text-sage-500 dark:text-sage-400 mt-0.5">{item.product.weight}</p>
                    )}
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="w-6 h-6 rounded-full bg-white dark:bg-forest-700 border border-sage-200 dark:border-forest-600 flex items-center justify-center hover:bg-sage-100 dark:hover:bg-forest-600 transition-colors"
                        >
                          <Minus className="w-3 h-3 text-sage-600 dark:text-sage-300" />
                        </button>
                        <span className="text-sm font-medium text-forest-800 dark:text-forest-100 w-5 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="w-6 h-6 rounded-full bg-white dark:bg-forest-700 border border-sage-200 dark:border-forest-600 flex items-center justify-center hover:bg-sage-100 dark:hover:bg-forest-600 transition-colors"
                        >
                          <Plus className="w-3 h-3 text-sage-600 dark:text-sage-300" />
                        </button>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-forest-700 dark:text-forest-200">₹{item.product.price * item.quantity}</span>
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="p-1 rounded-full hover:bg-red-100 dark:hover:bg-red-900/30 text-sage-400 hover:text-red-500 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-sage-100 dark:border-forest-800 space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-sage-600 dark:text-sage-400">
                <span>Subtotal</span>
                <span>₹{total}</span>
              </div>
              <div className="flex justify-between text-sm text-sage-600 dark:text-sage-400">
                <span>Shipping</span>
                <span>{total >= 999 ? <span className="text-forest-600 font-medium">FREE</span> : '₹80'}</span>
              </div>
              {total < 999 && (
                <p className="text-xs text-earth-600 dark:text-earth-400">Add ₹{999 - total} more for free shipping!</p>
              )}
              <div className="flex justify-between font-semibold text-forest-800 dark:text-forest-100 pt-2 border-t border-sage-100 dark:border-forest-700">
                <span>Total</span>
                <span>₹{total + (total >= 999 ? 0 : 80)}</span>
              </div>
            </div>
            <Link
              href="/checkout"
              onClick={closeCart}
              className="btn-primary w-full justify-center"
            >
              Proceed to Checkout <ArrowRight className="w-4 h-4" />
            </Link>
            <button onClick={closeCart} className="w-full text-center text-sm text-sage-500 dark:text-sage-400 hover:text-sage-700 dark:hover:text-sage-200 transition-colors">
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  )
}
