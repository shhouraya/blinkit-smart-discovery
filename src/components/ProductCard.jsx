import React from 'react'
import { useNavigate } from 'react-router-dom'
import StarRating from './StarRating.jsx'
import AddToCartControl from './AddToCartControl.jsx'

export default function ProductCard({ product }) {
  const navigate = useNavigate()

  return (
    <div
      onClick={() => navigate(`/product/${product.id}`)}
      className="bg-white rounded-2xl shadow-card hover:shadow-card-hover active:scale-[0.98] transition-all cursor-pointer flex flex-col overflow-hidden border border-gray-100"
    >
      <div className="relative bg-gray-50 flex items-center justify-center h-28">
        <span className="text-5xl">{product.emoji}</span>
        {product.isBestseller && (
          <span className="absolute top-2 left-2 bg-blinkit-yellow text-blinkit-text text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">
            🏆 Bestseller
          </span>
        )}
        <div className="absolute bottom-2 right-2">
          <AddToCartControl product={product} size="md" />
        </div>
      </div>
      <div className="p-3 flex flex-col gap-1.5 flex-1">
        <h3 className="font-semibold text-sm text-blinkit-text leading-snug line-clamp-2">
          {product.name}
        </h3>
        <div className="flex items-center gap-2">
          <StarRating rating={product.rating} count={product.ratingCount} />
        </div>
        <div className="flex items-baseline gap-1.5">
          <span className="font-bold text-sm">₹{product.price}</span>
          {product.mrp > product.price && (
            <span className="text-xs text-gray-400 line-through">₹{product.mrp}</span>
          )}
        </div>

        <div className="bg-amber-50 border border-amber-100 rounded-lg px-2 py-1.5 mt-1">
          <p className="text-[10px] font-semibold text-amber-700 mb-0.5">🤖 AI Summary</p>
          <p className="text-[11px] text-gray-600 line-clamp-2">{product.aiSummary}</p>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation()
            navigate(`/product/${product.id}`)
          }}
          className="mt-2 w-full bg-blinkit-yellow hover:bg-blinkit-yellow-dark text-blinkit-text font-bold text-xs py-2 rounded-lg transition-colors active:scale-95"
        >
          View Product
        </button>
      </div>
    </div>
  )
}
