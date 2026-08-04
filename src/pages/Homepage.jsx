import React from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header.jsx'
import MiniCard from '../components/MiniCard.jsx'
import Footer from '../components/Footer.jsx'
import {
  currentUser,
  recommendedCategory,
  essentialsCarousel,
  trendingCarousel,
} from '../data/mockData.js'

function Carousel({ title, items }) {
  return (
    <section className="mt-5 px-4">
      <h2 className="font-extrabold text-base text-blinkit-text mb-2.5">{title}</h2>
      <div className="flex gap-2.5 overflow-x-auto pb-1 -mx-4 px-4">
        {items.map((item) => (
          <MiniCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  )
}

export default function Homepage() {
  const navigate = useNavigate()

  return (
    <div className="app-shell flex flex-col">
      <Header />

      <main className="flex-1 pb-4">
        <p className="px-4 pt-4 text-sm text-gray-500">
          Hey <span className="font-semibold text-blinkit-text">{currentUser.name}</span>, here's what's fresh for you today
        </p>

        <Carousel title="Reorder your essentials" items={essentialsCarousel} />
        <Carousel title="Trending near you" items={trendingCarousel} />

        {/* Smart Discovery — the core feature of this prototype */}
        <section className="mt-6 px-4">
          <div
            onClick={() => navigate('/discover/pet-care-essentials')}
            className="relative overflow-hidden bg-gradient-to-br from-blinkit-yellow via-yellow-300 to-amber-200 rounded-2xl p-5 shadow-card-hover cursor-pointer active:scale-[0.98] transition-transform ring-2 ring-blinkit-yellow-dark/30"
          >
            <div className="absolute -right-4 -top-4 text-8xl opacity-20 rotate-12 select-none">
              {recommendedCategory.emoji}
            </div>
            <div className="relative">
              <span className="inline-flex items-center gap-1 bg-white/80 backdrop-blur-sm text-[11px] font-bold text-blinkit-text px-2.5 py-1 rounded-full mb-3">
                🌟 New Category for You
              </span>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-4xl">{recommendedCategory.emoji}</span>
                <h2 className="font-extrabold text-2xl text-blinkit-text leading-tight">
                  {recommendedCategory.name}
                </h2>
              </div>
              <p className="text-sm text-gray-800 leading-relaxed mb-4 max-w-[300px]">
                {recommendedCategory.reasonShort}
              </p>
              <button className="bg-blinkit-text text-white font-bold text-sm px-5 py-2.5 rounded-xl flex items-center gap-1.5 hover:bg-black transition-colors active:scale-95">
                Explore Category <span aria-hidden>→</span>
              </button>
            </div>
          </div>
        </section>

        <div className="px-4 mt-6">
          <div className="bg-gray-50 rounded-xl p-3 flex items-center gap-2.5">
            <span className="text-lg">🤖</span>
            <p className="text-[11px] text-gray-500 leading-snug">
              This section is personalized using AI based on your shopping habits.{' '}
              <span className="font-semibold text-gray-600">Tap to learn more in the footer.</span>
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
