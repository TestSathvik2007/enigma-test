'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function submitAchievement(formData: FormData) {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
      return { error: 'Not authenticated' }
  }

  const title = formData.get('title') as string
  const category = formData.get('category') as string
  const description = formData.get('description') as string
  const image_url = formData.get('image_url') as string

  const { error } = await supabase
    .from('achievements')
    .insert({
        user_id: user.id,
        title,
        category,
        description,
        image_url: image_url || null, // Optional
        status: 'pending' // Default status requires Admin approval
    })

  if (error) {
     return { error: error.message }
  }

  revalidatePath('/achievements', 'layout')
  redirect('/achievements')
}
