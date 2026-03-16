import { createClient } from '@/utils/supabase/server'
import { CodeCard } from '@/components/ui/CodeCard'
import { Trophy, Lightbulb, ChevronRight } from 'lucide-react'
import Link from 'next/link'

export default async function AchievementsPage() {
  const supabase = await createClient()

  // Fetch all approved achievements, including profile data
  const { data: achievements, error } = await supabase
    .from('achievements')
    .select(`
      *,
      profiles ( name, department )
    `)
    .eq('status', 'approved')
    .order('created_at', { ascending: false })

  return (
    <div className="flex-1 w-full flex flex-col items-center justify-start p-6 overflow-y-auto relative min-h-screen z-10">
      
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[150px] pointer-events-none z-0 animate-pulse-slow" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[150px] pointer-events-none z-0 animate-pulse-slow" style={{ animationDelay: '2s' }} />

      <div className="w-full max-w-4xl z-10 space-y-8 mt-10 mb-20 relative">
         
         {/* Page Header */}
         <div className="border-b border-white/10 pb-6 space-y-3">
             <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-xl flex items-center justify-center border border-indigo-500/30 shadow-inner">
                    <Trophy size={24} className="text-indigo-400" />
                 </div>
                 <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight">Achievements</h1>
             </div>
             <p className="font-sans text-gray-400 text-sm md:text-base leading-relaxed max-w-2xl px-1">
                 The verified ledger of groundbreaking work, hackathon victories, and academic excellence by Enigma scholars.
             </p>
         </div>

         {/* Call to action */}
         <div className="glass-card p-6 md:p-8 rounded-2xl flex flex-col md:flex-row items-start md:items-center gap-6 group hover:shadow-[0_8px_32px_0_rgba(99,102,241,0.15)] transition-all">
             <div className="p-4 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-2xl border border-purple-500/20 shrink-0">
                <Lightbulb className="text-pink-400 group-hover:scale-110 transition-transform" size={28} />
             </div>
             <div className="flex-1 space-y-1">
                <h3 className="text-white font-bold text-lg tracking-wide">Record a New Milestone</h3>
                <p className="text-gray-400 font-sans text-sm leading-relaxed">Have you recently won a hackathon, published a paper, or completed a major certification?</p>
             </div>
             <Link href="/submit" className="px-6 py-3.5 bg-white text-black hover:bg-gray-100 disabled:bg-white/10 disabled:text-gray-500 rounded-xl font-bold transition-all duration-300 shadow-[0_4px_14px_0_rgba(255,255,255,0.1)] hover:shadow-[0_6px_20px_rgba(255,255,255,0.2)] hover:-translate-y-0.5 flex justify-center items-center gap-2 text-sm mt-4 md:mt-0 whitespace-nowrap">
                Submit Record <ChevronRight size={16} />
             </Link>
         </div>

         {/* Feed */}
         <div className="space-y-6 pt-4">
            {!achievements || achievements.length === 0 ? (
                <div className="text-center glass-card border-dashed border-white/20 p-16 rounded-3xl font-sans text-gray-400 text-sm">
                   Awaiting initial milestone records...
                </div>
            ) : (
                achievements.map((item) => (
                    <CodeCard
                       key={item.id}
                       id={item.id}
                       title={item.title}
                       category={item.category}
                       description={item.description}
                       authorName={item.profiles?.name || 'Unknown User'}
                       authorDept={item.profiles?.department || 'Unknown Branch'}
                       date={item.created_at}
                       status={item.status}
                    />
                ))
            )}
         </div>

      </div>
    </div>
  )
}
