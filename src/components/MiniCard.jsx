import React from 'react'
import AddToCartControl from './AddToCartControl.jsx'

export default function MiniCard({ item }) {
  return (
    <div className="flex-shrink-0 w-28 bg-white rounded-xl shadow-card border border-gray-100 p-2.5 flex flex-col gap-1 hover:shadow-card-hover transition-shadow">
      <div className="relative bg-gray-50 rounded-lg h-16 flex items-center justify-center">
        <span className="text-3xl">{item.emoji}</span>
        <div className="absolute bottom-1 right-1">
          <AddToCartControl product={item} size="sm" />
        </div>
      </div>
      <p className="text-xs font-medium text-blinkit-text leading-tight line-clamp-2 mt-1">
        {item.name}
      </p>
      <div className="flex items-center justify-between mt-0.5">
        <span className="text-xs font-bold">₹{item.price}</span>
        <span className="text-[10px] text-gray-400">{item.unit}</span>
      </div>
    </div>
  )
}
