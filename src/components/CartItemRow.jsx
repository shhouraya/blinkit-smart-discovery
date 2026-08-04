import React from 'react'
import { useCart } from '../context/CartContext.jsx'

export default function CartItemRow({ item }) {
  const { addToCart, decrementFromCart, removeFromCart } = useCart()

  return (
    <div className="flex items-center gap-3 py-1">
      <div className="w-14 h-14 bg-gray-50 rounded-xl flex items-center justify-center flex-shrink-0 border border-gray-100">
        <span className="text-2xl">{item.emoji}</span>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-blinkit-text truncate">{item.name}</p>
        {item.unit && <p className="text-[11px] text-gray-400">{item.unit}</p>}
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-sm font-bold">₹{item.price}</span>
          {item.mrp > item.price && (
            <span className="text-[11px] text-gray-400 line-through">₹{item.mrp}</span>
          )}
        </div>
      </div>
      <div className="flex items-center gap-2.5 bg-blinkit-green text-white rounded-lg px-2 py-1.5 flex-shrink-0">
        <button
          onClick={() => decrementFromCart(item.id)}
          className="w-5 h-5 flex items-center justify-center font-bold text-sm active:scale-90 transition-transform"
          aria-label={`Decrease ${item.name} quantity`}
        >
          −
        </button>
        <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
        <button
          onClick={() => addToCart(item, 1, { silent: true })}
          className="w-5 h-5 flex items-center justify-center font-bold text-sm active:scale-90 transition-transform"
          aria-label={`Increase ${item.name} quantity`}
        >
          +
        </button>
      </div>
      <button
        onClick={() => removeFromCart(item.id)}
        className="text-gray-300 hover:text-gray-500 text-sm flex-shrink-0 px-1 transition-colors"
        aria-label={`Remove ${item.name} from cart`}
      >
        ✕
      </button>
    </div>
  )
}
