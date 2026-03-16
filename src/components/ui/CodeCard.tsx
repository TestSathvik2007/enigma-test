import { FileCode, Trophy, Star, ShieldCheck, Sparkles } from 'lucide-react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs))
}

interface CodeCardProps {
  id: string
  title: string
  category: string
  description: string
  authorName: string
  authorDept: string
  status?: string // 'pending', 'approved', 'rejected'
  date: string
  badgeIcon?: React.ReactNode
}

export function CodeCard({ id, title, category, description, authorName, authorDept, status = 'approved', date, badgeIcon }: CodeCardProps) {
  
  return (
    <div className="w-full glass-card glass-card-hover rounded-2xl overflow-hidden mb-8 group transition-all duration-300 relative flex flex-col">
      
      {/* Soft Top Gradient Decoration */}
      <div className="h-1.5 w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-80" />

      {/* Header */}
      <div className="px-6 py-4 flex items-center justify-between border-b border-white/5 bg-black/10">
         <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30">
                <Sparkles size={14} className="text-indigo-400"/>
            </div>
            <span className="text-gray-400 text-xs font-semibold tracking-wider uppercase font-sans">
              ID {id.substring(0, 8)}
            </span>
         </div>
         <div className="flex items-center gap-3 font-sans text-sm font-medium">
             {status === 'pending' && <span className="text-xs text-orange-400 bg-orange-400/10 px-3 py-1 rounded-full border border-orange-400/20">Review Pending</span>}
             {status === 'approved' && <span className="text-xs text-emerald-400 bg-emerald-400/10 px-3 py-1 rounded-full border border-emerald-400/20 flex items-center gap-1.5"><ShieldCheck size={14}/> Verified</span>}
             <span className="text-xs text-gray-500 font-normal">{new Date(date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
         </div>
      </div>

      {/* Main Content Area */}
      <div className="p-6 md:p-8 flex-1">
        
        <div className="flex items-start justify-between mb-5">
           <div>
              <h3 className="text-2xl font-bold text-white mb-2 leading-tight">{title}</h3>
              <div className="flex items-center gap-3">
                 <span className="text-purple-400 text-xs font-bold uppercase tracking-wider bg-purple-500/10 px-2.5 py-1 rounded-md border border-purple-500/20">{category}</span>
                 <span className="w-1 h-1 rounded-full bg-gray-600"></span>
                 <span className="text-gray-300 font-sans text-sm">{authorName} <span className="text-gray-500">· {authorDept}</span></span>
              </div>
           </div>
        </div>

        {/* Description text */}
        <div className="bg-black/20 border border-white/5 p-5 rounded-xl text-gray-300 font-sans text-sm leading-relaxed backdrop-blur-sm">
           <p className="whitespace-pre-wrap">{description}</p>
        </div>

      </div>

      {/* Footer Area */}
      {status === 'approved' && (
         <div className="px-6 md:px-8 py-4 bg-black/20 border-t border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-2 text-indigo-300 text-sm font-medium">
                <div className="w-6 h-6 rounded-full bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30">
                    {badgeIcon || <Trophy size={12} className="text-indigo-400" />} 
                </div>
                Achievement Validated
            </div>
            
            <button className="flex items-center gap-2 text-gray-400 hover:text-pink-400 transition-colors group/btn bg-white/5 hover:bg-pink-500/10 px-4 py-2 rounded-full border border-white/10 hover:border-pink-500/30 text-sm font-medium">
               <span>Praise</span>
               <Star size={16} className="group-hover/btn:fill-pink-400 transition-all" />
            </button>
         </div>
      )}

    </div>
  )
}
