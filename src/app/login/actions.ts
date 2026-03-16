'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'

export async function login(formData: FormData) {
  const supabase = await createClient()

  // type-casting here for convenience
  // in practice, you should validate your inputs
  const data = {
    email: formData.get('email') as string,
  }
  
  // Ensure the email belongs to jainuniversity.ac.in
  if (!data.email.endsWith('@jainuniversity.ac.in')) {
      return { error: 'Access restricted to @jainuniversity.ac.in emails.' }
  }

  const { error } = await supabase.auth.signInWithOtp({
    email: data.email,
    options: {
        // Redirection should be configured in your Supabase project dashboard
        emailRedirectTo: `${process.env.NEXT_PUBLIC_BASE_URL}/auth/confirm`,
    }
  })

  if (error) {
    return { error: error.message }
  }

  return { success: true }
}

// Optional, for when we build a logout feature down the line
export async function signout() {
  const supabase = await createClient()
  await supabase.auth.signOut()

  revalidatePath('/', 'layout')
  redirect('/login')
}
