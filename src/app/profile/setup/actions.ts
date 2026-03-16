'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function setupProfile(formData: FormData) {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
      return { error: 'Not authenticated' }
  }

  const name = formData.get('name') as string
  const usn = formData.get('usn') as string
  const department = formData.get('department') as string
  const year = formData.get('year') as string
  const skillsString = formData.get('skills') as string
  const github = formData.get('github') as string
  const linkedin = formData.get('linkedin') as string

  // Simple split by comma for skills
  const skills = skillsString.split(',').map(s => s.trim()).filter(s => s.length > 0)

  // Update the profiles table
  const { error } = await supabase
    .from('profiles')
    .update({
        name,
        usn,
        department,
        year,
        skills,
        github,
        linkedin,
        updated_at: new Date().toISOString()
    })
    .eq('id', user.id)

  if (error) {
     return { error: error.message }
  }

  revalidatePath('/profile', 'layout')
  redirect('/profile')
}
