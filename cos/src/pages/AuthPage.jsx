import { AuthForms } from '../components/AuthForms'
import { Zap } from 'lucide-react'
import { useAuthStore } from '../lib/store/useAuthStore'
import { Navigate } from 'react-router-dom'

export function AuthPage() {
  const { user } = useAuthStore()

  if (user) {
    return <Navigate to="/" replace />
  }

  return (
    <div className="container mx-auto px-4 py-12 flex flex-col items-center justify-center min-h-[80vh]">
      <div className="text-center mb-12">
        <h1 className="text-5xl md:text-6xl font-black uppercase tracking-tighter text-white mb-4">
          Join the <span className="text-primary">Army</span>
        </h1>
        <p className="text-muted-foreground uppercase tracking-widest font-bold">
          Unlock exclusive gear, save your cart, and checkout faster.
        </p>
      </div>
      
      <AuthForms />
      
      {/* Abstract background glow */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 blur-[150px] -z-10 rounded-full pointer-events-none" />
    </div>
  )
}
