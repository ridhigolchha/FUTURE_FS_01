import React, { useState } from 'react'
import { useStore } from '../context/store'

export default function Checkout() {
  const cart = useStore((s) => s.cart)
  const clearCart = useStore((s) => s.clearCart)
  const [form, setForm] = useState({ name: '', email: '', address: '' })
  const [submitted, setSubmitted] = useState(false)

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0)

  function submit(e) {
    e.preventDefault()
    if (!form.name || !form.email || !form.address) {
      alert('Please fill all fields')
      return
    }
    setSubmitted(true)
    clearCart()
  }

  if (submitted) return <div className="p-4 bg-white rounded shadow">Order placed! Check your email for confirmation (simulated).</div>

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="font-bold mb-3">Checkout</h2>
      <form onSubmit={submit} className="space-y-3">
        <input placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full border px-3 py-2 rounded" />
        <input placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full border px-3 py-2 rounded" />
        <textarea placeholder="Shipping address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="w-full border px-3 py-2 rounded" />

        <div className="flex items-center justify-between">
          <div className="font-bold">Total: ${total.toFixed(2)}</div>
          <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Place Order</button>
        </div>
      </form>
    </div>
  )
}