import React from 'react'
import { Link } from 'react-router-dom'
import SubHeader from '../components/SubHeader.jsx'
import CartItemRow from '../components/CartItemRow.jsx'
import CartEmptyState from '../components/CartEmptyState.jsx'
import Footer from '../components/Footer.jsx'
import { useCart } from '../context/CartContext.jsx'

export default function CartPage() {
  const { items, subtotal } = useCart()

  return (
    <div className="app-shell flex flex-col">
      <SubHeader title="My Cart" />

      <main className="flex-1 pb-4 flex flex-col">
        {items.length === 0 ? (
          <CartEmptyState
            description="Add products from the homepage or Pet Care Essentials to see them here."
            action={
              <Link
                to="/"
                className="mt-4 inline-block bg-blinkit-yellow hover:bg-blinkit-yellow-dark text-blinkit-text font-bold text-sm px-6 py-2.5 rounded-xl transition-colors active:scale-95"
              >
                Continue Shopping
              </Link>
            }
          />
        ) : (
          <>
            <div className="flex-1 px-4 py-3 flex flex-col gap-3">
              {items.map((item) => (
                <CartItemRow key={item.id} item={item} />
              ))}
            </div>

            <section className="px-4 mt-2">
              <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-gray-500">Subtotal</span>
                  <span className="font-extrabold text-lg text-blinkit-text">₹{subtotal}</span>
                </div>
                <button
                  onClick={(e) => e.preventDefault()}
                  className="w-full bg-blinkit-yellow hover:bg-blinkit-yellow-dark text-blinkit-text font-extrabold text-sm py-3.5 rounded-xl shadow-card active:scale-[0.98] transition-all"
                >
                  Proceed to Checkout
                </button>
                <p className="text-[10px] text-gray-400 text-center mt-2">
                  This is a prototype — checkout is not implemented.
                </p>
              </div>
            </section>
          </>
        )}
      </main>

      <Footer />
    </div>
  )
}
