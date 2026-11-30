import { createClient } from '@supabase/supabase-js'

// Only ResetPasswordView uses this client, and that page is not routed yet.
// Never log the URL or key: anything printed to the console is visible to every visitor.
export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
)
