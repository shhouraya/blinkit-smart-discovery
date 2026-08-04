import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function SubHeader({ title }) {
  const navigate = useNavigate()
  const { count } = useCart()

  return (
    <header className="bg-white px-3 py-3 flex items-center gap-3 sticky top-0 z-30 border-b border-gray-100">
      <button
        onClick={() => navigate(-1)}
        className="w-9 h-9 rounded-full bg-gray-50 flex items-center justify-center active:scale-90 transition-transform flex-shrink-0"
        aria-label="Back"
      >
        ←
      </button>
      <h1 className="font-bold text-base text-blinkit-text flex-1 truncate">{title}</h1>
      <button
        onClick={() => navigate('/cart')}
        className="relative w-9 h-9 bg-gray-50 rounded-full flex items-center justify-center flex-shrink-0 active:scale-90 transition-transform"
        aria-label={`Cart, ${count} item${count === 1 ? '' : 's'}`}
      >
        <span className="text-base">🛒</span>
        {count > 0 && (
          <span className="absolute -top-1 -right-1 bg-blinkit-green text-white text-[10px] font-bold rounded-full min-w-[16px] h-[16px] flex items-center justify-center px-1 animate-pop">
            {count}
          </span>
        )}
      </button>
    </header>
  )
}
