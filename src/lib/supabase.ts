import { createClient, SupabaseClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.SUPABASE_URL
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

// Create a null-safe supabase client with anon key (for client-side use)
// In production, env vars should always be set
// In development, we allow the app to run without them (API will return empty results)
let supabase: SupabaseClient | null = null

if (supabaseUrl && supabaseAnonKey) {
  supabase = createClient(supabaseUrl, supabaseAnonKey)
} else {
  console.warn('Supabase environment variables not configured. User assignments feature will be disabled.')
}

// Create a server-side supabase client with service role key
// This bypasses RLS and should only be used in server-side API routes
let supabaseAdmin: SupabaseClient | null = null

if (supabaseUrl && supabaseServiceRoleKey) {
  supabaseAdmin = createClient(supabaseUrl, supabaseServiceRoleKey)
} else {
  console.warn('Supabase service role key not configured. Some server-side features may be limited.')
}

export { supabase, supabaseAdmin }
