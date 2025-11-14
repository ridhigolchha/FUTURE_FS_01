import React, { useState } from 'react'
import { useStore } from './context/store'
import ProductList from './components/ProductList'
import Cart from './components/Cart'
import Checkout from './components/Checkout'

export default function App() {
  const addToCart = useStore((s) => s.addToCart)
  const cart = useStore((s) => s.cart)
  const [showCheckout, setShowCheckout] = useState(false)

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
        <header className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Mini E‑Commerce</h1>
          <div className="text-sm text-gray-600">Cart: <span className="font-semibold">{cart.reduce((s, i) => s + i.qty, 0)}</span></div>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <section className="lg:col-span-2">
            <ProductList onAdd={addToCart} />
          </section>

          <aside className="space-y-4">
            <Cart />
            {showCheckout ? <Checkout /> : (
              <div className="bg-white p-4 rounded shadow">
                <button onClick={() => setShowCheckout(true)} className="w-full px-4 py-2 bg-indigo-600 text-white rounded">Go to Checkout</button>
              </div>
            )}
          </aside>
        </main>
      </div>
    </div>
  )
}