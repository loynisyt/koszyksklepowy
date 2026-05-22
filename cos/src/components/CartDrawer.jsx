import { useCartStore } from '../lib/store/useCartStore'
import { Button } from './ui/button'
import { ShoppingCart, Zap, Plus, Minus, Trash2 } from 'lucide-react'
import { useAuthStore } from '../lib/store/useAuthStore'
import { loadStripe } from '@stripe/stripe-js'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || 'pk_test_TYooMQauvdEDq54NiTphI7jx')

export function CartDrawer() {
  const { cartItems, getCartTotal, removeFromCart, updateQuantity } = useCartStore()
  const { user } = useAuthStore()

  const handleCheckout = async () => {
    try {
      const stripe = await stripePromise
      if (!stripe) throw new Error("Stripe not loaded")
      
      console.log("Proceeding to checkout with total:", getCartTotal())
      
      // Map cart items to dummy line_items for Stripe
      const lineItems = cartItems.map(item => ({
        price: 'price_dummy_id', // Needs to be an actual price ID in real app
        quantity: item.quantity
      }))
      
      // In a real app, you hit your backend to create a checkout session ID, then redirect.
      // Here we just simulate an open attempt:
      const { error } = await stripe.redirectToCheckout({
        lineItems: [{ price: 'price_1MotwRLkdIwHu7ixYcPLm5uZ', quantity: 1 }], // placeholder dummy price
        mode: 'payment',
        successUrl: window.location.origin + '/?success=true',
        cancelUrl: window.location.origin + '/?canceled=true',
      })
      
      if (error) {
        console.warn("Stripe redirect error (expected without real backend):", error)
        alert(`Stripe error: ${error.message}. You need a valid Price ID from your Stripe Dashboard to redirect successfully.`)
      }
    } catch (err) {
      console.error(err)
      alert("Checkout failed: " + err.message)
    }
  }

  const rawTotal = getCartTotal()
  const discountMultiplier = user ? 0.9 : 1 // 10% discount for logged-in users
  const finalTotal = rawTotal * discountMultiplier

  return (
    <Sheet>
      <SheetTrigger render={
        <Button variant="outline" size="icon" className="relative border-primary/50 hover:bg-primary/20 hover:text-primary transition-all duration-300">
          <ShoppingCart className="h-5 w-5" />
          {cartItems.length > 0 && (
            <Badge className="absolute -top-2 -right-2 px-2 py-0.5 bg-primary text-primary-foreground font-bold">
              {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
            </Badge>
          )}
        </Button>
      } />
      <SheetContent className="w-full sm:max-w-md border-l border-primary/20 bg-[#0a0a0a]">

        <SheetHeader>
          <SheetTitle className="text-2xl font-bold uppercase tracking-widest text-primary border-b border-primary/20 pb-4">Your Cart</SheetTitle>
        </SheetHeader>
        
        <div className="flex flex-col h-[calc(100vh-8rem)] mt-6">
          <ScrollArea className="flex-1 pr-4">
            {cartItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-40 text-muted-foreground">
                <ShoppingCart className="h-12 w-12 mb-4 opacity-20" />
                <p className="uppercase tracking-widest text-sm font-bold">Cart is empty</p>
              </div>
            ) : (
              <div className="space-y-6">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex gap-4 p-4 border border-border/50 rounded-lg bg-black">
                    <div className="w-20 h-20 bg-black/50 rounded-md border border-primary/20 flex items-center justify-center overflow-hidden">
                      <img src={item.image} alt={item.name} className="w-auto h-full object-contain" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold uppercase tracking-wide text-white">{item.name}</h4>
                      <p className="text-primary font-bold mt-1">${item.price.toFixed(2)}</p>
                      
                      <div className="flex items-center gap-3 mt-3">
                        <div className="flex items-center border border-border rounded-md">
                          <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-2 py-1 hover:text-primary text-white"><Minus className="h-3 w-3" /></button>
                          <span className="w-8 text-center text-sm font-bold text-white">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-2 py-1 hover:text-primary text-white"><Plus className="h-3 w-3" /></button>
                        </div>
                        <button onClick={() => removeFromCart(item.id)} className="text-muted-foreground hover:text-destructive transition-colors p-1 ml-auto">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </ScrollArea>
          
          {cartItems.length > 0 && (
            <div className="pt-6 border-t border-border mt-auto space-y-4">
              {user ? (
                <div className="space-y-1">
                  <div className="flex justify-between font-bold text-sm uppercase tracking-wide text-muted-foreground line-through">
                    <span>Subtotal:</span>
                    <span>${rawTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-black text-xl uppercase tracking-wide text-white">
                    <span>Total (10% OFF):</span>
                    <span className="text-primary drop-shadow-[0_0_5px_rgba(144,197,63,0.5)]">${finalTotal.toFixed(2)}</span>
                  </div>
                </div>
              ) : (
                <div className="flex justify-between font-black text-xl uppercase tracking-wide text-white">
                  <span>Total:</span>
                  <span className="text-primary drop-shadow-[0_0_5px_rgba(144,197,63,0.5)]">${finalTotal.toFixed(2)}</span>
                </div>
              )}
              <Button onClick={handleCheckout} className="w-full uppercase font-black tracking-widest py-6 bg-primary hover:bg-primary/80 text-black text-lg transition-transform hover:scale-[1.02]">
                ZAPŁAĆ
              </Button>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  )
}
