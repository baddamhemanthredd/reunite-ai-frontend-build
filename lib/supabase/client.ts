import { createBrowserClient } from "@supabase/ssr"

let supabaseClient: ReturnType<typeof createBrowserClient> | undefined

export function createClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  const missingVariables = [
    !supabaseUrl && "NEXT_PUBLIC_SUPABASE_URL",
    !supabaseAnonKey && "NEXT_PUBLIC_SUPABASE_ANON_KEY",
  ].filter(Boolean)

  if (missingVariables.length > 0) {
    throw new Error(`Supabase is not configured. Missing: ${missingVariables.join(", ")}`)
  }

  if (!supabaseClient) {
    supabaseClient = createBrowserClient(supabaseUrl!, supabaseAnonKey!, {
      cookieOptions: { secure: process.env.NODE_ENV === "production" },
    })
  }

  return supabaseClient
}
