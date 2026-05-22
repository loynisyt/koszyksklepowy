import { useState } from 'react'
import { useAuthStore } from '../lib/store/useAuthStore'
import { Button } from './ui/button'
import { Zap } from 'lucide-react'

export function AuthForms() {
  const { signInWithEmail, signUpWithEmail, signInWithGoogle } = useAuthStore()
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setMessage('')
    setLoading(true)

    try {
      if (isLogin) {
        const { error } = await signInWithEmail(email, password)
        if (error) throw error
        setMessage("Logged in successfully!")
      } else {
        const { error } = await signUpWithEmail(email, password)
        if (error) throw error
        setMessage("Check your email for the confirmation link!")
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleLogin = async () => {
    setError('')
    try {
      const { error } = await signInWithGoogle()
      if (error) throw error
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="w-full max-w-md mx-auto p-8 rounded-2xl bg-[#0a0a0a] border border-border/50 shadow-[0_0_30px_rgba(144,197,63,0.1)]">
      <div className="flex justify-center mb-8">
        <img src="favicon.png" alt="Monster Logo" className="h-32 w-32 object-contain group-hover:scale-110 transition-transform duration-300 drop-shadow-[0_0_15px_rgba(144,197,63,0.6)]" />
      </div>
      
      <div className="flex gap-4 mb-8">
        <button 
          onClick={() => { setIsLogin(true); setError(''); setMessage(''); }}
          className={`flex-1 py-3 font-black uppercase tracking-widest text-sm transition-all border-b-2 ${isLogin ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-white'}`}
        >
          Login
        </button>
        <button 
          onClick={() => { setIsLogin(false); setError(''); setMessage(''); }}
          className={`flex-1 py-3 font-black uppercase tracking-widest text-sm transition-all border-b-2 ${!isLogin ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-white'}`}
        >
          Sign Up
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2">Email</label>
          <input 
            type="email" 
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-[#111] border-none outline-none text-white px-4 py-3 focus:ring-2 focus:ring-primary transition-all font-mono"
            placeholder="monster@energy.com"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2">Password</label>
          <input 
            type="password" 
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-[#111] border-none outline-none text-white px-4 py-3 focus:ring-2 focus:ring-primary transition-all font-mono"
            placeholder="••••••••"
          />
        </div>

        {error && (
          <div className="p-3 bg-destructive/10 border border-destructive/50 text-destructive text-sm font-bold">
            {error}
          </div>
        )}

        {message && (
          <div className="p-3 bg-primary/10 border border-primary/50 text-primary text-sm font-bold">
            {message}
          </div>
        )}

        <Button 
          type="submit" 
          disabled={loading}
          className="w-full bg-primary hover:bg-primary/80 text-black font-black uppercase tracking-widest py-6 text-lg transition-transform hover:scale-[1.02]"
        >
          {loading ? 'Processing...' : (isLogin ? 'Unleash' : 'Join the Army')}
        </Button>
      </form>
      
      <div className="mt-6 border-t border-border/50 pt-6">
        <Button 
          type="button"
          onClick={handleGoogleLogin}
          variant="outline"
          className="w-full border-primary/50 hover:bg-primary/20 hover:text-primary font-bold uppercase tracking-widest py-6"
        >
          Continue with Google
        </Button>
      </div>
    </div>
  )
}

