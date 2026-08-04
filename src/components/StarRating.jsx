import React from 'react'

export default function StarRating({ rating, count, size = 'sm' }) {
  const textSize = size === 'sm' ? 'text-xs' : 'text-sm'
  return (
    <span className={`inline-flex items-center gap-1 ${textSize} font-medium text-gray-700`}>
      <span className="inline-flex items-center gap-0.5 bg-blinkit-green/10 text-blinkit-green px-1.5 py-0.5 rounded">
        {rating.toFixed(1)} <span aria-hidden>★</span>
      </span>
      {count && <span className="text-gray-400">({count})</span>}
    </span>
  )
}
