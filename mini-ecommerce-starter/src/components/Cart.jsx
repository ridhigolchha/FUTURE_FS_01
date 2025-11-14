import React from 'react'
import { useStore } from '../context/store'

export default function Cart() {
  const cart = useStore((s) => s.cart)
  const updateQty = useStore((s) => s.updateQty)
  const removeFromCart = useStore((s) => s.removeFromCart)
  const clearCart = useStore((s) => s.clearCart)

  const total = cart.reduce((sum, it) => sum + it.price * it.qty, 0)

  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <h2 className="font-bold text-lg">Shopping Cart</h2>
      {cart.length === 0 ? (
        <p className="mt-3 text-gray-500">Your cart is empty.</p>
      ) : (
        <div className="mt-3 space-y-3">
          {cart.map((item) => (
            <div key={item.id} className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <img src={item.image} alt="" className="w-14 h-10 object-cover rounded" />
                <div>
                  <div className="font-medium">{item.name}</div>
                  <div className="text-sm text-gray-500">${item.price.toFixed(2)}</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min="1"
                  value={item.qty}
                  onChange={(e) => updateQty(item.id, Math.max(1, Number(e.target.value)))}
                  className="w-16 border px-2 py-1 rounded"
                />
                <button onClick={() => removeFromCart(item.id)} className="text-red-500">Remove</button>
              </div>
            </div>
          ))}

          <div className="border-t pt-3 flex items-center justify-between">
            <div className="font-bold">Total</div>
            <div className="font-bold">${total.toFixed(2)}</div>
          </div>

          <div className="flex gap-2 justify-end">
            <button onClick={clearCart} className="px-4 py-2 bg-gray-200 rounded">Clear</button>
            <button onClick={() => alert('Checkout simulated — form would go here')} className="px-4 py-2 bg-green-600 text-white rounded">Checkout</button>
          </div>
        </div>
      )}
    </div>
  )
}