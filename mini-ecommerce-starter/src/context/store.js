import { create } from 'zustand'

export const useStore = create((set) => ({
  cart: [],
  addToCart: (product) =>
    set((state) => {
      const existing = state.cart.find((i) => i.id === product.id)
      if (existing) {
        return {
          cart: state.cart.map((i) =>
            i.id === product.id ? { ...i, qty: i.qty + 1 } : i
          ),
        }
      }
      return { cart: [...state.cart, { ...product, qty: 1 }] }
    }),
  updateQty: (id, qty) =>
    set((state) => ({ cart: state.cart.map((i) => (i.id === id ? { ...i, qty } : i)) })),
  removeFromCart: (id) => set((state) => ({ cart: state.cart.filter((i) => i.id !== id) })),
  clearCart: () => set({ cart: [] }),
}))