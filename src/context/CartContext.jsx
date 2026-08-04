import React, { createContext, useCallback, useContext, useMemo, useState } from 'react'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)

  const openCart = useCallback(() => setIsCartOpen(true), [])
  const closeCart = useCallback(() => setIsCartOpen(false), [])

  const addToCart = useCallback(
    (product, quantity = 1, { silent = false } = {}) => {
      setItems((prev) => {
        const existing = prev.find((i) => i.id === product.id)
        if (existing) {
          return prev.map((i) =>
            i.id === product.id ? { ...i, quantity: i.quantity + quantity } : i
          )
        }
        return [...prev, { ...product, quantity }]
      })
      // A genuine "add" (not an incremental +/- tap) opens the cart drawer
      // as a quick visual confirmation of what was just added.
      if (!silent) {
        openCart()
      }
    },
    [openCart]
  )

  const decrementFromCart = useCallback((id) => {
    setItems((prev) =>
      prev.flatMap((i) => {
        if (i.id !== id) return [i]
        if (i.quantity <= 1) return []
        return [{ ...i, quantity: i.quantity - 1 }]
      })
    )
  }, [])

  const removeFromCart = useCallback((id) => {
    setItems((prev) => prev.filter((i) => i.id !== id))
  }, [])

  const getQuantity = useCallback(
    (id) => items.find((i) => i.id === id)?.quantity || 0,
    [items]
  )

  const count = useMemo(() => items.reduce((sum, i) => sum + i.quantity, 0), [items])
  const subtotal = useMemo(
    () => items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    [items]
  )

  const value = useMemo(
    () => ({
      items,
      count,
      subtotal,
      addToCart,
      decrementFromCart,
      removeFromCart,
      getQuantity,
      isCartOpen,
      openCart,
      closeCart,
    }),
    [items, count, subtotal, addToCart, decrementFromCart, removeFromCart, getQuantity, isCartOpen, openCart, closeCart]
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
