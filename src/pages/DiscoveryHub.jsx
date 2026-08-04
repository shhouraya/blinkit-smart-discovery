import React from 'react'
import SubHeader from '../components/SubHeader.jsx'
import ProductCard from '../components/ProductCard.jsx'
import Footer from '../components/Footer.jsx'
import { recommendedCategory, products } from '../data/mockData.js'

export default function DiscoveryHub() {
  return (
    <div className="app-shell flex flex-col">
      <SubHeader title={recommendedCategory.name} />

      <main className="flex-1 pb-4">
        <div className="bg-gradient-to-br from-blinkit-yellow via-yellow-300 to-amber-200 px-4 pt-6 pb-8 text-center">
          <span className="text-5xl block mb-2">{recommendedCategory.emoji}</span>
          <h1 className="font-extrabold text-2xl text-blinkit-text">{recommendedCategory.name}</h1>
          <p className="text-xs text-gray-700 mt-1">Curated for you, first-time buyer</p>
        </div>

        <section className="px-4 -mt-4">
          <div className="bg-white rounded-2xl shadow-card-hover p-4">
            <h2 className="font-bold text-sm text-blinkit-text mb-2.5 flex items-center gap-1.5">
              🤖 Why we're recommending this
            </h2>
            <ul className="flex flex-col gap-2">
              {recommendedCategory.reasonDetailed.map((reason, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-gray-600 leading-relaxed">
                  <span className="text-blinkit-green mt-0.5">●</span>
                  {reason}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="px-4 mt-6">
          <h2 className="font-extrabold text-base text-blinkit-text mb-3">
            Recommended for First-time Buyers
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
