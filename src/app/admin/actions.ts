'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function reviewAchievement(achievementId: string, status: 'approved' | 'rejected') {
  const supabase = await createClient()

  // Verify the user is an admin
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not authenticated' }
  
  const { data: profile } = await supabase
    .from('profiles')
    .select('is_admin')
    .eq('id', user.id)
    .single()
    
  if (!profile?.is_admin) return { error: 'Unauthorized' }

  // Update the achievement status
  const { error } = await supabase
    .from('achievements')
    .update({ status })
    .eq('id', achievementId)

  if (error) {
     return { error: error.message }
  }

  // If approved, add points to the user's reputation score
  if (status === 'approved') {
      const { data: achievement } = await supabase
         .from('achievements')
         .select('user_id')
         .eq('id', achievementId)
         .single()
         
      if (achievement?.user_id) {
         // Call a rpc or just fetch and update for MVP
         const { data: userProfile } = await supabase
            .from('profiles')
            .select('reputation_score')
            .eq('id', achievement.user_id)
            .single()
            
         const currentScore = userProfile?.reputation_score || 0
         
         await supabase
            .from('profiles')
            .update({ reputation_score: currentScore + 20 })
            .eq('id', achievement.user_id)
      }
  }

  revalidatePath('/admin', 'layout')
  revalidatePath('/achievements', 'layout')
  return { success: true }
}
