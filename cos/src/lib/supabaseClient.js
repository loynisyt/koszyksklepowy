import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://dbovaamikgxkjrgfelxh.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRib3ZhYW1pa2d4a2pyZ2ZlbHhoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzkxNDY2NTgsImV4cCI6MjA5NDcyMjY1OH0.S1IKphKt757v2OsaJnAtHaA1IqoTiUJgGLdsMjjsnqs'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
