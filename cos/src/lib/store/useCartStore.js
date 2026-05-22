import { create } from 'zustand'

export const useCartStore = create((set, get) => ({
  cartItems: [],
  
  setCartItems: (items) => set({ cartItems: items }),
  
  addToCart: (product) => set((state) => {
    const existingItem = state.cartItems.find(item => item.id === product.id)
    if (existingItem) {
      return {
        cartItems: state.cartItems.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      }
    }
    return { cartItems: [...state.cartItems, { ...product, quantity: 1 }] }
  }),

  removeFromCart: (productId) => set((state) => ({
    cartItems: state.cartItems.filter(item => item.id !== productId)
  })),

  updateQuantity: (productId, quantity) => set((state) => {
    if (quantity <= 0) {
      return {
        cartItems: state.cartItems.filter(item => item.id !== productId)
      }
    }
    return {
      cartItems: state.cartItems.map(item => 
        item.id === productId ? { ...item, quantity } : item
      )
    }
  }),

  clearCart: () => set({ cartItems: [] }),

  getCartTotal: () => {
    return get().cartItems.reduce((total, item) => total + (item.price * item.quantity), 0)
  }
}))

