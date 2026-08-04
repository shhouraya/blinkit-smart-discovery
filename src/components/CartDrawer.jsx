import React from 'react'
import { useCart } from '../context/CartContext.jsx'
import CartItemRow from './CartItemRow.jsx'
import CartEmptyState from './CartEmptyState.jsx'

export default function CartDrawer() {
  const { items, subtotal, isCartOpen, closeCart } = useCart()

  if (!isCartOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 flex items-end justify-center animate-fade-in"
      onClick={closeCart}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full max-w-[420px] rounded-t-2xl max-h-[85vh] flex flex-col animate-slide-up"
      >
        <div className="px-5 pt-5 pb-3 border-b border-gray-100 flex items-center justify-between flex-shrink-0">
          <h2 className="font-extrabold text-lg flex items-center gap-1.5">🛒 Your Cart</h2>
          <button
            onClick={closeCart}
            className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center active:scale-90 transition-transform"
            aria-label="Close cart"
          >
            ✕
          </button>
        </div>

        {items.length === 0 ? (
          <CartEmptyState
            description="Add products from the homepage or Pet Care Essentials to see them here."
            action={
              <button
                onClick={closeCart}
                className="mt-4 bg-blinkit-yellow hover:bg-blinkit-yellow-dark text-blinkit-text font-bold text-sm px-6 py-2.5 rounded-xl transition-colors active:scale-95"
              >
                Continue Shopping
              </button>
            }
          />
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-3 flex flex-col gap-3">
              {items.map((item) => (
                <CartItemRow key={item.id} item={item} />
              ))}
            </div>

            <div className="flex-shrink-0 border-t border-gray-100 px-5 py-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-gray-500">Subtotal</span>
                <span className="font-extrabold text-lg text-blinkit-text">₹{subtotal}</span>
              </div>
              <button
                onClick={closeCart}
                className="w-full bg-blinkit-yellow hover:bg-blinkit-yellow-dark text-blinkit-text font-extrabold text-sm py-3.5 rounded-xl shadow-card active:scale-[0.98] transition-all"
              >
                Continue Shopping
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
