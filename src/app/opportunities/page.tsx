import { createClient } from '@/utils/supabase/server'
import { Briefcase, Calendar, Link as LinkIcon, Sparkles } from 'lucide-react'

export default async function OpportunitiesPage() {
  const supabase = await createClient()

  // Fetch opportunities
  const { data: opportunities } = await supabase
    .from('opportunities')
    .select('*')
    .order('deadline', { ascending: true }) // closest deadlines first
    .limit(50)

  return (
    <div className="flex-1 w-full flex flex-col items-center justify-start p-6 overflow-y-auto relative min-h-screen z-10">
      
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none z-0 animate-pulse-slow" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-rose-500/10 rounded-full blur-[150px] pointer-events-none z-0 animate-pulse-slow" style={{ animationDelay: '2s' }} />

      <div className="w-full max-w-5xl z-10 space-y-8 mt-10 mb-20 relative">
         
         {/* Page Header */}
         <div className="border-b border-white/10 pb-6 space-y-3">
             <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-gradient-to-br from-emerald-400/20 to-teal-500/20 rounded-xl flex items-center justify-center border border-emerald-500/30 shadow-inner">
                    <Sparkles size={24} className="text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.5)]" />
                 </div>
                 <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight">Opportunities</h1>
             </div>
             <p className="font-sans text-gray-400 text-sm md:text-base leading-relaxed max-w-2xl px-1">
                 Curated fellowships, hackathons, and exclusive career bounties for Enigma scholars to accelerate their trajectory.
             </p>
         </div>

         <div className="space-y-6 pt-4">
            {!opportunities || opportunities.length === 0 ? (
                <div className="glass-card border-dashed border-white/20 p-16 rounded-3xl font-sans text-gray-400 text-sm text-center">
                   No active opportunities listed at the moment.
                </div>
            ) : (
                opportunities.map((item) => {
                    const isUrgent = new Date(item.deadline).getTime() - new Date().getTime() < 7 * 24 * 60 * 60 * 1000; // Less than 7 days
                    
                    return (
                        <div key={item.id} className={`glass-card rounded-2xl overflow-hidden flex flex-col md:flex-row group transition-all duration-300 relative ${isUrgent ? 'border-rose-500/30 hover:shadow-[0_8px_32px_0_rgba(244,63,94,0.15)]' : 'hover:shadow-[0_8px_32px_0_rgba(52,211,153,0.15)]'}`}>
                            
                            {/* Decorative Edge Glow */}
                            <div className={`absolute left-0 top-0 w-1.5 h-full ${isUrgent ? 'bg-gradient-to-b from-rose-400 to-pink-600' : 'bg-gradient-to-b from-emerald-400 to-teal-600 opacity-80'} transition-all`} />

                            {/* Left side info */}
                            <div className="p-6 md:p-8 flex-1 border-b md:border-b-0 md:border-r border-white/10 relative">
                                <h3 className="text-white font-black text-2xl font-sans mb-3 flex items-start gap-4 tracking-tight group-hover:text-emerald-300 transition-colors">
                                   <div className={`p-2 rounded-lg ${isUrgent ? 'bg-rose-500/10' : 'bg-emerald-500/10'}`}>
                                      <Briefcase size={22} className={`${isUrgent ? 'text-rose-400' : 'text-emerald-400'} shrink-0`} />
                                   </div>
                                   <span className="mt-1">{item.title}</span>
                                </h3>
                                <div className="bg-black/20 border border-white/5 p-5 rounded-xl text-gray-300 font-sans text-sm leading-relaxed mb-6 backdrop-blur-sm">
                                   {item.description}
                                </div>
                                {item.link && (
                                    <a href={item.link} target="_blank" rel="noreferrer" className={`inline-flex items-center gap-2 px-6 py-3 bg-white/5 border ${isUrgent ? 'border-rose-500/30 text-rose-300 hover:bg-rose-500/20' : 'border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/20'} transition-all text-sm font-bold rounded-xl`}>
                                       Apply Now <LinkIcon size={16} />
                                    </a>
                                )}
                            </div>

                            {/* Right side metadata */}
                            <div className="p-6 md:p-8 bg-black/20 md:w-72 flex flex-col justify-center relative backdrop-blur-md">
                                
                                <div className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider relative z-10">Application Deadline</div>
                                <div className={`flex items-center gap-3 font-sans font-medium text-base bg-white/5 p-4 rounded-xl border ${isUrgent ? 'border-rose-500/40 text-rose-300' : 'border-emerald-500/30 text-emerald-300'} relative z-10 shadow-inner`}>
                                    <Calendar size={20} className={isUrgent ? 'animate-pulse' : ''} />
                                    {new Date(item.deadline).toLocaleDateString(undefined, {
                                        weekday: 'short', year: 'numeric', month: 'short', day: 'numeric'
                                    })}
                                </div>
                                {isUrgent && (
                                   <div className="mt-4 text-rose-400 text-xs font-bold tracking-wide flex items-center gap-2 relative z-10 bg-rose-500/10 px-3 py-2 rounded-lg border border-rose-500/20 w-max mx-auto shadow-sm">
                                      <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span> Urgent Deadline
                                   </div>
                                )}
                            </div>
                            
                        </div>
                    )
                })
            )}
         </div>

      </div>
    </div>
  )
}
