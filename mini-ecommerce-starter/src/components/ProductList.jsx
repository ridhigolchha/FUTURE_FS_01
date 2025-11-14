import React, { useState } from 'react'
import ProductCard from './ProductCard'
import { products as allProducts } from '../data/products'

export default function ProductList({ onAdd }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')

  const categories = ['All', ...Array.from(new Set(allProducts.map((p) => p.category)))]

  const filtered = allProducts.filter((p) => {
    if (category !== 'All' && p.category !== category) return false
    if (query && !p.name.toLowerCase().includes(query.toLowerCase())) return false
    return true
  })

  return (
    <div>
      <div className="flex gap-2 items-center mb-4">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products..."
          className="border px-3 py-2 rounded w-full"
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="border px-2 py-2 rounded">
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} onAdd={onAdd} />
        ))}
      </div>
    </div>
  )
}