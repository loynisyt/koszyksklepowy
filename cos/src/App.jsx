import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import { Button } from './components/ui/button'
import { Home, LogIn, LogOut, Zap, User } from 'lucide-react'
import products from './lib/Products'
import { useAuthStore } from './lib/store/useAuthStore'
import { CartDrawer } from './components/CartDrawer'
import { useCartStore } from './lib/store/useCartStore'
import { AuthPage } from './pages/AuthPage'
import { ProfilePage } from './pages/ProfilePage'
import { AboutPage } from './pages/AboutPage'
import { useEffect } from 'react'
import './App.css'

function App() {
  const { user, signOut } = useAuthStore()
  const navigate = useNavigate()
  const { cartItems, setCartItems } = useCartStore()

  // Load cart on mount or login
  useEffect(() => {
    if (user) {
      const saved = localStorage.getItem('monster-cart-storage')
      if (saved) {
        try {
          const parsed = JSON.parse(saved)
          if (parsed.length > 0) {
            setCartItems(parsed)
          }
        } catch (e) {
          console.error(e)
        }
      }
    } else {
      // Clear cart on logout if desired, or just let guest use a transient cart
      setCartItems([])
    }
  }, [user, setCartItems])

  // Save cart on changes, only if logged in
  useEffect(() => {
    if (user) {
      localStorage.setItem('monster-cart-storage', JSON.stringify(cartItems))
    }
  }, [cartItems, user])

  return (
    <div className="min-h-screen bg-background font-sans antialiased text-foreground selection:bg-primary selection:text-black">
      <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center mx-auto px-4">
          <div className="mr-4 flex">
            <Link to="/" className="mr-6 flex items-center space-x-2 group">
              <img src="favicon.png" alt="Monster Logo" className="h-8 w-16 object-contain group-hover:scale-110 transition-transform drop-shadow-[0_0_10px_rgba(144,197,63,0.8)]" />
              <span className="font-black text-xl tracking-wider text-white uppercase hidden sm:inline-block">
                Monster <span className="text-primary">Shop</span>
              </span>
            </Link>
            <nav className="flex items-center space-x-6 text-sm font-bold uppercase tracking-widest">
              <Link to="/" className="transition-colors hover:text-primary text-foreground/80">Home</Link>
              <Link to="/products" className="transition-colors hover:text-primary text-foreground/80">Gear</Link>
              <Link to="/about" className="transition-colors hover:text-primary text-foreground/80">About</Link>
            </nav>
          </div>
          <div className="flex flex-1 items-center justify-end space-x-4">
            
            <CartDrawer />

            {user ? (
              <div className="flex items-center gap-2">
                <Button onClick={() => navigate('/profile')} variant="ghost" size="icon" className="text-foreground/80 hover:text-primary hover:bg-primary/10">
                  <User className="h-5 w-5" />
                </Button>
                <Button onClick={signOut} variant="ghost" className="gap-2 font-bold uppercase tracking-widest text-xs hover:text-destructive hover:bg-destructive/10">
                  <LogOut className="h-4 w-4" />
                  <span className="hidden sm:inline">Logout</span>
                </Button>
              </div>
            ) : (
              <Button onClick={() => navigate('/auth')} variant="default" className="gap-2 bg-primary text-black hover:bg-primary/80 font-black uppercase tracking-widest text-xs shadow-[0_0_15px_rgba(144,197,63,0.3)]">
                <LogIn className="h-4 w-4" />
                <span className="hidden sm:inline">Login</span>
              </Button>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomeRoute />} />
          <Route path="/products" element={<ProductsRoute />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/about" element={<AboutPage />} />

        </Routes>
      </main>
    </div>
  )
}

function HomeRoute() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col items-center justify-center text-center py-24 min-h-[70vh] relative overflow-hidden rounded-2xl border border-primary/20 bg-card/30">
        
        {/* Abstract background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-64 bg-primary/20 blur-[100px] -z-10 rounded-full" />
        
        <img src="favicon.png" alt="Monster Logo" className="h-48 w-48 object-contain mb-8 drop-shadow-[0_0_20px_rgba(144,197,63,0.8)]" />
        <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6 text-foreground drop-shadow-md">
          Unleash the <span className="text-primary drop-shadow-[0_0_10px_rgba(144,197,63,0.6)]">Beast</span>
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground max-w-[700px] mb-12 font-medium tracking-wide uppercase">
          Premium gear for those who push the limits. Session saved, cart ready. Connect with Stripe for checkout.
        </p>
        <div className="flex flex-wrap justify-center gap-6 z-10">
          <Link to="/products">
            <Button size="lg" className="rounded-none border-2 border-primary bg-primary text-black hover:bg-primary/80 px-10 py-8 text-lg font-black uppercase tracking-widest shadow-[0_0_20px_rgba(144,197,63,0.4)] transition-all hover:scale-105">
              Shop Gear
            </Button>
          </Link>

          <Link to="/about">
            <Button size="lg" className="rounded-none border-2 border-primary bg-black text-primary hover:bg-primary/20 px-10 py-8 text-lg font-black uppercase tracking-widest shadow-[0_0_20px_rgba(144,197,63,0.4)] transition-all hover:scale-105">
              About us
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}

function ProductCard({ product }) {
  const { addToCart } = useCartStore()

  return (
    <div className="group flex flex-col bg-[#0a0a0a] border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(144,197,63,0.15)] overflow-hidden">
      <div className="relative aspect-square overflow-hidden bg-black flex items-center justify-center p-8">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-auto h-full object-contain group-hover:scale-110 transition-transform duration-500 z-10"
        />
        {/* Glow effect based on flavor color */}
        <div 
          className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity duration-500 blur-2xl z-0"
          style={{ backgroundColor: product.color || '#90c53f' }}
        />
      </div>
      
      <div className="p-6 flex flex-col flex-1 relative border-t border-border/50">
        <div className="absolute -top-5 right-6 bg-primary text-black font-black px-4 py-1 text-lg shadow-[0_0_10px_rgba(144,197,63,0.5)] z-20 transform -skew-x-12">
          <span className="block transform skew-x-12">${product.price.toFixed(2)}</span>
        </div>
        
        <h3 className="font-black text-xl mb-2 uppercase tracking-wider mt-2 text-white">{product.name}</h3>
        <p className="text-sm text-muted-foreground mb-6 flex-1 line-clamp-2">
          {product.description || "High performance gear for maximum energy output."}
        </p>
        
        <Button 
          onClick={() => addToCart(product)}
          variant="outline" 
          className="w-full border-primary/50 hover:bg-primary hover:text-black font-black uppercase tracking-widest transition-all text-primary"
        >
          Add to Cart
        </Button>
      </div>
    </div>
  )
}

function CategorySection({ title, products }) {
  if (!products || products.length === 0) return null;

  return (
    <div className="mb-24 flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
      {/* Category Logo / Title Section */}
      <div className="lg:w-1/4 w-full flex-shrink-0 sticky top-24 pt-4">
        <div className="border-l-4 border-primary pl-6 py-2">
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-white break-words leading-none">
            {title}
          </h2>
          <div className="mt-4 w-16 h-1 bg-primary"></div>
        </div>
      </div>
      
      {/* Products Grid */}
      <div className="lg:w-3/4 w-full grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}

function ProductsRoute() {
  const juicedProducts = products.filter(p => p.category === 'Juiced')
  const rehabProducts = products.filter(p => p.category === 'Rehab')
  const ultraProducts = products.filter(p => p.category === 'Ultra')

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex items-center gap-4 mb-16 pb-4">
        <img src="favicon.png" alt="Monster Logo" className="h-10 w-20 object-contain drop-shadow-[0_0_10px_rgba(144,197,63,0.8)]" />
        <h1 className="text-6xl font-black uppercase tracking-tighter text-white">Our Gear</h1>
      </div>
      
      <CategorySection title="Juiced" products={juicedProducts} />
      <CategorySection title="Rehab" products={rehabProducts} />
      <CategorySection title="Ultra" products={ultraProducts} />
      
    </div>
  )
}

export default App
