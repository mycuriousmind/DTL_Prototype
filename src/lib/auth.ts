import { requireSupabase } from './supabase'

export async function signUp(email: string, password: string, displayName: string) {
  return requireSupabase().auth.signUp({
    email,
    password,
    options: { data: { display_name: displayName } },
  })
}

export async function signIn(email: string, password: string) {
  return requireSupabase().auth.signInWithPassword({ email, password })
}

export async function signOut() {
  const { error } = await requireSupabase().auth.signOut()
  if (error) throw error
}
