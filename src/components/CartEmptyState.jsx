import React from 'react'

export default function CartEmptyState({ description, action }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center py-12 px-5 gap-2">
      <span className="text-5xl">🛒</span>
      <p className="font-semibold text-sm text-blinkit-text mt-2">Your cart is empty</p>
      <p className="text-xs text-gray-400 text-center">{description}</p>
      {action}
    </div>
  )
}
