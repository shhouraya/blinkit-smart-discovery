import React, { useState } from 'react'
import { useParams, Navigate } from 'react-router-dom'
import SubHeader from '../components/SubHeader.jsx'
import StarRating from '../components/StarRating.jsx'
import Footer from '../components/Footer.jsx'
import { useCart } from '../context/CartContext.jsx'
import { getProductById } from '../data/mockData.js'

export default function ProductPage() {
  const { id } = useParams()
  const product = getProductById(id)
  const { addToCart } = useCart()
  const [qty, setQty] = useState(1)
  const [whyOpen, setWhyOpen] = useState(false)

  if (!product) return <Navigate to="/" replace />

  return (
    <div className="app-shell flex flex-col">
      <SubHeader title={product.name} />

      <main className="flex-1 pb-6">
        <div className="bg-gray-50 h-56 flex items-center justify-center">
          <span className="text-8xl">{product.emoji}</span>
        </div>

        <section className="px-4 pt-4">
          <p className="text-xs text-gray-400">{product.unit}</p>
          <h1 className="font-extrabold text-xl text-blinkit-text mt-0.5">{product.name}</h1>
          <p className="text-sm text-gray-500 mt-0.5">{product.subtitle}</p>

          <div className="flex items-center gap-2 mt-2">
            <StarRating rating={product.rating} count={product.ratingCount} size="md" />
            {product.isBestseller && (
              <span className="bg-blinkit-yellow text-blinkit-text text-[10px] font-bold px-2 py-0.5 rounded-full">
                🏆 Bestseller
              </span>
            )}
          </div>

          <div className="flex items-baseline gap-2 mt-3">
            <span className="font-extrabold text-2xl">₹{product.price}</span>
            {product.mrp > product.price && (
              <>
                <span className="text-sm text-gray-400 line-through">₹{product.mrp}</span>
                <span className="text-xs font-semibold text-blinkit-green">
                  {Math.round((1 - product.price / product.mrp) * 100)}% OFF
                </span>
              </>
            )}
          </div>

          <div className="flex items-center gap-3 mt-4">
            <span className="text-sm font-semibold text-gray-600">Qty</span>
            <div className="flex items-center gap-3 bg-gray-50 rounded-lg px-3 py-1.5">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="w-6 h-6 flex items-center justify-center font-bold text-blinkit-text active:scale-90 transition-transform"
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="font-bold text-sm w-4 text-center">{qty}</span>
              <button
                onClick={() => setQty((q) => q + 1)}
                className="w-6 h-6 flex items-center justify-center font-bold text-blinkit-text active:scale-90 transition-transform"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          </div>

          <button
            onClick={() => addToCart(product, qty)}
            className="w-full bg-blinkit-yellow hover:bg-blinkit-yellow-dark text-blinkit-text font-extrabold text-sm py-3.5 rounded-xl mt-4 shadow-card active:scale-[0.98] transition-all"
          >
            Add to Cart
          </button>
        </section>

        {/* Buy with Confidence — AI-assisted trust section */}
        <section className="px-4 mt-7">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-4">
            <h2 className="font-extrabold text-base text-blinkit-text mb-3">Buy with Confidence</h2>

            <div className="flex flex-wrap items-center gap-2 mb-3">
              <StarRating rating={product.rating} count={product.ratingCount} />
              {product.isBestseller && (
                <span className="bg-blinkit-yellow text-blinkit-text text-[10px] font-bold px-2 py-0.5 rounded-full">
                  🏆 Bestseller
                </span>
              )}
              {product.frequentlyRepurchased && (
                <span className="bg-orange-50 text-orange-600 text-[10px] font-bold px-2 py-0.5 rounded-full">
                  🔥 Frequently repurchased
                </span>
              )}
            </div>

            <div className="bg-amber-50 border border-amber-100 rounded-xl p-3 mb-3">
              <p className="text-[11px] font-bold text-amber-700 mb-1 flex items-center gap-1">
                🤖 AI Summary
              </p>
              <p className="text-xs text-gray-700 leading-relaxed">{product.aiSummary}</p>
            </div>

            <ul className="grid grid-cols-1 gap-1.5 mb-3">
              {product.tags.map((tag) => (
                <li key={tag} className="flex items-center gap-2 text-xs text-gray-600">
                  <span className="text-blinkit-green font-bold">✔</span>
                  {tag}
                </li>
              ))}
            </ul>

            <button
              onClick={() => setWhyOpen((o) => !o)}
              className="w-full flex items-center justify-between text-left border-t border-gray-100 pt-3 active:opacity-70 transition-opacity"
            >
              <span className="font-semibold text-sm text-blinkit-text">Why this product?</span>
              <span
                className={`text-gray-400 transition-transform ${whyOpen ? 'rotate-180' : ''}`}
                aria-hidden
              >
                ▾
              </span>
            </button>
            {whyOpen && (
              <p className="text-xs text-gray-600 leading-relaxed mt-2 animate-slide-up">
                {product.whyRecommended}
              </p>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
