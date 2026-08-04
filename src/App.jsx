import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { CartProvider } from './context/CartContext.jsx'
import Homepage from './pages/Homepage.jsx'
import DiscoveryHub from './pages/DiscoveryHub.jsx'
import ProductPage from './pages/ProductPage.jsx'
import CartPage from './pages/CartPage.jsx'
import CartDrawer from './components/CartDrawer.jsx'

export default function App() {
  return (
    <CartProvider>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/discover/pet-care-essentials" element={<DiscoveryHub />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/cart" element={<CartPage />} />
      </Routes>
      <CartDrawer />
    </CartProvider>
  )
}
