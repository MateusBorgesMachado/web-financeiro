import { createBrowserClient } from '@supabase/ssr'

// ❌ ERRADO: export async function createClient()
// ✅ CERTO: 
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}