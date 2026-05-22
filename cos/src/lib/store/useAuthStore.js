import { create } from 'zustand'
import { supabase } from '@/lib/supabaseClient'

export const useAuthStore = create((set) => ({
  user: null,
  loading: true,

  setUser: (user) => set({ user }),
  setLoading: (loading) => set({ loading }),

  signInWithGoogle: async () => {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin,
        queryParams: {
          prompt: 'select_account'
        }
      }
    })
    return { data, error }
  },

  signInWithEmail: async (email, password) => {
    return await supabase.auth.signInWithPassword({ email, password })
  },

  signUpWithEmail: async (email, password) => {
    return await supabase.auth.signUp({ email, password })
  },

  signOut: async () => {
    await supabase.auth.signOut()
  }
}))

// Initialize auth state listener
supabase.auth.getSession().then(({ data: { session } }) => {
  useAuthStore.getState().setUser(session?.user ?? null)
  useAuthStore.getState().setLoading(false)
})

supabase.auth.onAuthStateChange((_event, session) => {
  useAuthStore.getState().setUser(session?.user ?? null)
})
