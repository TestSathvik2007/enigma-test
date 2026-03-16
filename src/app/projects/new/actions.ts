'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function submitProject(formData: FormData) {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not authenticated' }

  const title = formData.get('title') as string
  const description = formData.get('description') as string
  const tech_stack_str = formData.get('tech_stack') as string
  const github_link = formData.get('github_link') as string
  const demo_link = formData.get('demo_link') as string

  const tech_stack = tech_stack_str.split(',').map(s => s.trim()).filter(Boolean)

  const { error } = await supabase
    .from('projects')
    .insert({
        user_id: user.id,
        title,
        description,
        tech_stack,
        github_link: github_link || null,
        demo_link: demo_link || null
    })

  if (error) {
     return { error: error.message }
  }

  // Add rep score points automatically for adding a project
  const { data: profile } = await supabase
    .from('profiles')
    .select('reputation_score')
    .eq('id', user.id)
    .single()
    
  if (profile) {
     await supabase
        .from('profiles')
        .update({ reputation_score: (profile.reputation_score || 0) + 15 })
        .eq('id', user.id)
  }

  revalidatePath('/projects', 'layout')
  redirect('/projects')
}
