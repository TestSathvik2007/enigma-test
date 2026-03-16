import { createClient } from '@/utils/supabase/server'
import { Terminal, ShieldAlert, Check, X, Shield, Activity } from 'lucide-react'
import { reviewAchievement } from './actions'
import { redirect } from 'next/navigation'

export default async function AdminDashboard() {
  const supabase = await createClient()

  // Verify Admin Access
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('is_admin')
    .eq('id', user.id)
    .single()

  if (!profile?.is_admin) {
      return (
          <div className="flex-1 w-full bg-[#050508] text-rose-400 flex items-center justify-center p-8 font-sans">
              <div className="glass-card max-w-md w-full p-10 rounded-3xl text-center border-rose-500/20 relative overflow-hidden group">
                  <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-rose-500 to-orange-500 opacity-80" />
                  <div className="w-20 h-20 bg-rose-500/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-rose-500/20 shadow-inner group-hover:scale-110 transition-transform">
                     <ShieldAlert size={36} className="text-rose-400 drop-shadow-[0_0_8px_rgba(244,63,94,0.5)]" />
                  </div>
                  <h1 className="text-2xl font-black mb-3 text-white tracking-tight">Access Denied</h1>
                  <p className="text-sm text-gray-400 leading-relaxed font-medium">You lack the necessary root privileges <span className="text-rose-300 font-mono text-xs bg-rose-500/10 px-1 py-0.5 rounded">is_admin: true</span> to view the command console.</p>
              </div>
          </div>
      )
  }

  // Fetch pending achievements
  const { data: pendingAchievements } = await supabase
    .from('achievements')
    .select(`*, profiles ( name, department )`)
    .eq('status', 'pending')
    .order('created_at', { ascending: false })

  return (
    <div className="flex-1 w-full flex flex-col items-center justify-start p-6 overflow-y-auto relative min-h-screen z-10">
      
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[150px] pointer-events-none z-0 animate-pulse-slow" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[150px] pointer-events-none z-0 animate-pulse-slow" style={{ animationDelay: '2s' }} />

      <div className="w-full max-w-6xl mx-auto pb-20 mt-10 relative z-10">
         
         {/* Page Header */}
         <div className="mb-10 border-b border-white/10 pb-6">
             <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-gradient-to-br from-emerald-400/20 to-teal-500/20 rounded-xl flex items-center justify-center border border-emerald-500/30 shadow-inner">
                    <Shield size={24} className="text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.5)]" />
                 </div>
                 <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight">Admin Console</h1>
             </div>
             <p className="font-sans text-gray-400 text-sm md:text-base leading-relaxed px-1 mt-3">
                 Enigma system management and central moderation queue.
             </p>
         </div>

         <div className="space-y-6 flex flex-col">
            <h2 className="text-white font-bold text-xl flex items-center gap-3 border-b border-white/10 pb-3 font-sans">
               <Activity size={20} className="text-blue-400" /> Pending Review Queue ({pendingAchievements?.length || 0})
            </h2>

            {!pendingAchievements || pendingAchievements.length === 0 ? (
                <div className="glass-card border-dashed border-white/20 p-16 rounded-3xl font-sans text-gray-400 text-sm text-center">
                   System queue is empty. No pending achievements require moderation.
                </div>
            ) : (
                <div className="glass-card rounded-2xl overflow-hidden border border-white/10 relative">
                   <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-emerald-400 via-teal-500 to-cyan-500 opacity-80 z-20"></div>
                   
                   <div className="overflow-x-auto relative z-10">
                       <table className="w-full text-left font-sans text-sm">
                          <thead className="bg-white/5 text-gray-300 font-semibold border-b border-white/10">
                             <tr>
                                <th className="px-6 py-4">ID</th>
                                <th className="px-6 py-4">Student</th>
                                <th className="px-6 py-4">Title & Domain</th>
                                <th className="px-6 py-4">Proof</th>
                                <th className="px-6 py-4 text-center">Action</th>
                             </tr>
                          </thead>
                          <tbody className="divide-y divide-white/5 bg-black/10 backdrop-blur-md">
                             {pendingAchievements.map((item) => (
                                 <tr key={item.id} className="hover:bg-white/5 transition-colors group">
                                     <td className="px-6 py-5 text-gray-500 font-mono text-xs">{item.id.substring(0,6)}...</td>
                                     <td className="px-6 py-5">
                                        <div className="text-white font-bold flex items-center gap-2">
                                           {item.profiles?.name}
                                        </div>
                                        <div className="text-xs text-gray-400 font-medium mt-0.5">{item.profiles?.department}</div>
                                     </td>
                                     <td className="px-6 py-5">
                                        <div className="text-gray-200 font-medium max-w-xs truncate group-hover:text-blue-300 transition-colors" title={item.title}>{item.title}</div>
                                        <div className="text-xs text-indigo-300 font-medium mt-0.5">{item.category}</div>
                                     </td>
                                     <td className="px-6 py-5">
                                        {item.image_url ? (
                                            <a href={item.image_url} target="_blank" rel="noreferrer" className="text-blue-400 hover:text-blue-300 font-medium transition-colors bg-blue-500/10 hover:bg-blue-500/20 px-3 py-1.5 rounded-lg border border-blue-500/20 text-xs">Verify Link</a>
                                        ) : (
                                            <span className="text-gray-500 italic text-xs">N/A</span>
                                        )}
                                     </td>
                                     <td className="px-6 py-5">
                                        <div className="flex items-center justify-center gap-3">
                                            <form action={async () => {
                                                "use server";
                                                await reviewAchievement(item.id, 'approved');
                                            }}>
                                               <button type="submit" className="p-2.5 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500 hover:text-white border border-emerald-500/30 rounded-xl transition-all hover:shadow-[0_0_15px_rgba(52,211,153,0.5)] group/btn" title="Approve">
                                                  <Check size={18} className="group-hover/btn:scale-110 transition-transform" />
                                               </button>
                                            </form>
                                            
                                            <form action={async () => {
                                                "use server";
                                                await reviewAchievement(item.id, 'rejected');
                                            }}>
                                               <button type="submit" className="p-2.5 bg-rose-500/10 text-rose-400 hover:bg-rose-500 hover:text-white border border-rose-500/30 rounded-xl transition-all hover:shadow-[0_0_15px_rgba(244,63,94,0.5)] group/btn" title="Reject">
                                                  <X size={18} className="group-hover/btn:scale-110 transition-transform" />
                                               </button>
                                            </form>
                                        </div>
                                     </td>
                                 </tr>
                             ))}
                          </tbody>
                       </table>
                   </div>
                </div>
            )}
         </div>

      </div>
    </div>
  )
}
