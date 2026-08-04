import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function Header() {
  const navigate = useNavigate()
  const { count } = useCart()

  return (
    <header className="bg-gradient-to-b from-blinkit-yellow to-yellow-200 px-4 pt-4 pb-3 sticky top-0 z-30">
      <div className="flex items-center justify-between mb-3">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-1.5 active:scale-95 transition-transform"
        >
          <span className="text-2xl leading-none">⚡</span>
          <span className="font-extrabold text-lg tracking-tight text-blinkit-text">blinkit</span>
        </button>
        <button
          onClick={() => navigate('/cart')}
          className="relative w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow-card active:scale-90 transition-transform"
          aria-label={`Cart, ${count} item${count === 1 ? '' : 's'}`}
        >
          <span className="text-lg">🛒</span>
          {count > 0 && (
            <span className="absolute -top-1.5 -right-1.5 bg-blinkit-green text-white text-[10px] font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1 animate-pop">
              {count}
            </span>
          )}
        </button>
      </div>
      <div className="flex items-center gap-2 bg-white rounded-xl px-3 py-2.5 shadow-card">
        <span className="text-gray-500">🔍</span>
        <span className="text-gray-500 text-sm">Search "pet food, toys and more"</span>
      </div>
    </header>
  )
}
