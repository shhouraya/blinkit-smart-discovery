import React from 'react'
import { useCart } from '../context/CartContext.jsx'

export default function AddToCartControl({ product, size = 'sm' }) {
  const { getQuantity, addToCart, decrementFromCart } = useCart()
  const qty = getQuantity(product.id)

  const stop = (e) => e.stopPropagation()
  const pad = size === 'sm' ? 'px-2 py-1' : 'px-2.5 py-1.5'
  const textSize = size === 'sm' ? 'text-[10px]' : 'text-xs'

  if (qty > 0) {
    return (
      <div
        onClick={stop}
        className={`flex items-center gap-2 bg-blinkit-green text-white rounded-lg ${pad} shadow-sm`}
      >
        <button
          onClick={() => decrementFromCart(product.id)}
          className="w-4 h-4 flex items-center justify-center font-bold leading-none active:scale-90 transition-transform"
          aria-label={`Decrease ${product.name} quantity`}
        >
          −
        </button>
        <span className={`${textSize} font-bold w-3 text-center`}>{qty}</span>
        <button
          onClick={() => addToCart(product, 1, { silent: true })}
          className="w-4 h-4 flex items-center justify-center font-bold leading-none active:scale-90 transition-transform"
          aria-label={`Increase ${product.name} quantity`}
        >
          +
        </button>
      </div>
    )
  }

  return (
    <button
      onClick={(e) => {
        stop(e)
        addToCart(product, 1)
      }}
      className={`bg-white border-2 border-blinkit-green text-blinkit-green font-extrabold ${textSize} ${pad} rounded-lg shadow-sm active:scale-95 transition-transform`}
    >
      ADD
    </button>
  )
}
