import { useState, useEffect } from 'react'
import { useAuthStore } from '../lib/store/useAuthStore'
import { supabase } from '../lib/supabaseClient'
import { Button } from '../components/ui/button'
import { User, Package, MapPin, Phone, CreditCard, ChevronRight } from 'lucide-react'
import { Navigate } from 'react-router-dom'

export function ProfilePage() {
  const { user } = useAuthStore()
  const [activeTab, setActiveTab] = useState('shipping') // 'shipping' | 'orders'
  
  // Profile state
  const [fullName, setFullName] = useState('')
  const [shippingAddress, setShippingAddress] = useState('')
  const [phone, setPhone] = useState('')
  const [profileLoading, setProfileLoading] = useState(false)
  const [profileMessage, setProfileMessage] = useState('')

  // Orders state
  const [orders, setOrders] = useState([])
  const [ordersLoading, setOrdersLoading] = useState(false)

  // Redirect if not logged in
  if (!user) {
    return <Navigate to="/auth" replace />
  }

  // Fetch Data
  useEffect(() => {
    if (!user) return;

    // Load from user metadata directly
    if (user.user_metadata) {
      setFullName(user.user_metadata.full_name || '')
      setShippingAddress(user.user_metadata.shipping_address || '')
      setPhone(user.user_metadata.phone || '')
    }

    const fetchOrders = async () => {
      setOrdersLoading(true)
      const { data, error } = await supabase
        .from('orders')
        .select(`
          id,
          total_amount_gr,
          status,
          created_at
        `)
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
      
      if (data) {
        setOrders(data)
      } else if (error) {
        console.error("Orders fetch error:", error)
      }
      setOrdersLoading(false)
    }

    fetchOrders()
  }, [user])

  const handleUpdateProfile = async (e) => {
    e.preventDefault()
    setProfileLoading(true)
    setProfileMessage('')

    // Update using Supabase Auth metadata instead of a separate profiles table
    const { data, error } = await supabase.auth.updateUser({
      data: {
        full_name: fullName,
        shipping_address: shippingAddress,
        phone: phone
      }
    })

    if (error) {
      setProfileMessage(`Error: ${error.message}`)
    } else {
      setProfileMessage('Profile updated successfully!')
      // Optionally update the local Zustand store user object
      useAuthStore.getState().setUser(data.user)
    }
    setProfileLoading(false)
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl min-h-[80vh]">
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Sidebar */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="bg-[#0a0a0a] border border-border/50 rounded-2xl p-6 sticky top-24">
            <div className="flex items-center gap-3 mb-8 border-b border-border/50 pb-6">
              <div className="bg-primary/20 p-3 rounded-full text-primary shadow-[0_0_15px_rgba(144,197,63,0.3)]">
                <User className="h-6 w-6" />
              </div>
              <div>
                <h2 className="font-black uppercase tracking-wider text-white">Your Base</h2>
                <p className="text-xs text-muted-foreground break-all">{user.email}</p>
              </div>
            </div>
            
            <nav className="space-y-2">
              <button 
                onClick={() => setActiveTab('shipping')}
                className={`w-full flex items-center justify-between px-4 py-3 font-bold uppercase tracking-widest text-sm transition-all rounded-lg ${
                  activeTab === 'shipping' 
                  ? 'bg-primary text-black shadow-[0_0_15px_rgba(144,197,63,0.3)]' 
                  : 'text-muted-foreground hover:bg-white/5 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4" />
                  <span>Shipping</span>
                </div>
                {activeTab === 'shipping' && <ChevronRight className="h-4 w-4" />}
              </button>
              
              <button 
                onClick={() => setActiveTab('orders')}
                className={`w-full flex items-center justify-between px-4 py-3 font-bold uppercase tracking-widest text-sm transition-all rounded-lg ${
                  activeTab === 'orders' 
                  ? 'bg-primary text-black shadow-[0_0_15px_rgba(144,197,63,0.3)]' 
                  : 'text-muted-foreground hover:bg-white/5 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Package className="h-4 w-4" />
                  <span>Orders</span>
                </div>
                {activeTab === 'orders' && <ChevronRight className="h-4 w-4" />}
              </button>
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          <div className="bg-[#0a0a0a] border border-border/50 rounded-2xl p-8 min-h-[500px]">
            
            {/* TAB: SHIPPING DETAILS */}
            {activeTab === 'shipping' && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h1 className="text-3xl font-black uppercase tracking-tighter text-white mb-8 border-l-4 border-primary pl-4 drop-shadow-[0_0_5px_rgba(144,197,63,0.5)]">
                  Shipping Details
                </h1>
                
                <form onSubmit={handleUpdateProfile} className="space-y-6 max-w-2xl">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2 flex items-center gap-2">
                      <User className="h-3 w-3" /> Full Name
                    </label>
                    <input 
                      type="text" 
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-[#111] border border-border/50 rounded-lg outline-none text-white px-4 py-3 focus:ring-2 focus:ring-primary focus:border-transparent transition-all font-mono"
                      placeholder="John Doe"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2 flex items-center gap-2">
                      <MapPin className="h-3 w-3" /> Address
                    </label>
                    <textarea 
                      value={shippingAddress}
                      onChange={(e) => setShippingAddress(e.target.value)}
                      className="w-full bg-[#111] border border-border/50 rounded-lg outline-none text-white px-4 py-3 focus:ring-2 focus:ring-primary focus:border-transparent transition-all font-mono min-h-[100px]"
                      placeholder="123 Monster Ave, Neon City, 99-100"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2 flex items-center gap-2">
                      <Phone className="h-3 w-3" /> Phone
                    </label>
                    <input 
                      type="text" 
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-[#111] border border-border/50 rounded-lg outline-none text-white px-4 py-3 focus:ring-2 focus:ring-primary focus:border-transparent transition-all font-mono"
                      placeholder="+48 000 000 000"
                    />
                  </div>

                  {profileMessage && (
                    <div className={`p-4 text-sm font-bold border rounded-lg ${profileMessage.includes('Error') ? 'bg-destructive/10 border-destructive/50 text-destructive' : 'bg-primary/10 border-primary/50 text-primary'}`}>
                      {profileMessage}
                    </div>
                  )}

                  <Button 
                    type="submit" 
                    disabled={profileLoading}
                    className="bg-primary hover:bg-primary/80 text-black font-black uppercase tracking-widest py-6 px-8 text-lg transition-transform hover:scale-105 shadow-[0_0_15px_rgba(144,197,63,0.3)]"
                  >
                    {profileLoading ? 'Saving...' : 'Update Base'}
                  </Button>
                </form>
              </div>
            )}

            {/* TAB: ORDER HISTORY */}
            {activeTab === 'orders' && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h1 className="text-3xl font-black uppercase tracking-tighter text-white mb-8 border-l-4 border-primary pl-4 drop-shadow-[0_0_5px_rgba(144,197,63,0.5)]">
                  Mission History
                </h1>

                {ordersLoading ? (
                  <div className="flex items-center justify-center py-12 text-primary font-bold animate-pulse">
                    Scanning database...
                  </div>
                ) : orders.length === 0 ? (
                  <div className="text-center py-16 border-2 border-dashed border-border/50 rounded-xl bg-black/50">
                    <Package className="h-16 w-16 mx-auto mb-4 text-primary/30" />
                    <h3 className="font-bold text-xl uppercase tracking-wider text-white">No missions found</h3>
                    <p className="text-sm text-muted-foreground mt-2 font-mono">Your gear drops will appear here.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map((order) => (
                      <div key={order.id} className="bg-[#111] border border-border/50 hover:border-primary/50 transition-colors p-6 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm hover:shadow-[0_0_15px_rgba(144,197,63,0.1)]">
                        <div className="space-y-1">
                          <p className="text-xs font-mono text-muted-foreground">ID: {order.id.split('-')[0]}...</p>
                          <h4 className="font-black text-lg text-white uppercase tracking-wide">
                            {new Date(order.created_at).toLocaleDateString()}
                          </h4>
                          <div className="flex gap-2 mt-2">
                            <span className={`text-xs px-2 py-1 font-bold uppercase rounded-md ${
                              order.status === 'completed' ? 'bg-primary/20 text-primary border border-primary/20' : 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20'
                            }`}>
                              {order.status || 'Pending'}
                            </span>
                          </div>
                        </div>
                        
                        <div className="md:text-right">
                          <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest mb-1">Total</p>
                          <p className="text-2xl font-black text-primary drop-shadow-[0_0_5px_rgba(144,197,63,0.3)]">
                            ${((order.total_amount_gr || 0) / 100).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
            
          </div>
        </main>
      </div>
      
      {/* Background Glow */}
      <div className="fixed top-1/2 right-0 w-[500px] h-[500px] bg-primary/5 blur-[150px] -z-10 rounded-full pointer-events-none" />
    </div>
  )
}

