import React from 'react'

export default function ProductCard({ product, onAdd }) {
  return (
    <div className="border rounded-lg overflow-hidden shadow-sm bg-white">
      <img src={product.image} alt={product.name} className="w-full h-40 object-cover" />
      <div className="p-3">
        <h3 className="font-semibold">{product.name}</h3>
        <p className="text-sm text-gray-500">{product.category}</p>
        <div className="mt-2 flex items-center justify-between">
          <span className="font-bold">${product.price.toFixed(2)}</span>
          <button
            onClick={() => onAdd(product)}
            className="px-3 py-1 bg-blue-600 text-white rounded-md text-sm"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  )
}