import { createClient } from '@/utils/supabase/server'
import { FolderGit2, GitBranch, Play, Star, ExternalLink, Plus, LayoutTemplate } from 'lucide-react'
import Link from 'next/link'

export default async function ProjectsPage() {
  const supabase = await createClient()

  // Fetch all projects, including profile data
  const { data: projects, error } = await supabase
    .from('projects')
    .select(`
      *,
      profiles ( name, department )
    `)
    .order('created_at', { ascending: false })

  return (
    <div className="flex-1 w-full flex flex-col items-center justify-start p-6 overflow-y-auto relative min-h-screen z-10">
      
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[150px] pointer-events-none z-0 animate-pulse-slow" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[150px] pointer-events-none z-0 animate-pulse-slow" style={{ animationDelay: '2s' }} />

      <div className="w-full max-w-5xl z-10 space-y-8 mt-10 mb-20 relative">
         
         {/* Page Header */}
         <div className="border-b border-white/10 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
             <div className="space-y-3">
                 <div className="flex items-center gap-4">
                     <div className="w-12 h-12 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-xl flex items-center justify-center border border-blue-500/30 shadow-inner">
                        <LayoutTemplate size={24} className="text-blue-400" />
                     </div>
                     <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight">Project Gallery</h1>
                 </div>
                 <p className="font-sans text-gray-400 text-sm md:text-base leading-relaxed px-1">
                     Explore the diverse archive of open-source projects and deployed systems built across the campus.
                 </p>
             </div>
             <Link href="/projects/new" className="px-6 py-3 bg-white text-black hover:bg-gray-100 rounded-xl transition-all font-bold flex items-center justify-center gap-2 group shadow-[0_4px_14px_0_rgba(255,255,255,0.1)] hover:shadow-[0_6px_20px_rgba(255,255,255,0.2)] hover:-translate-y-0.5 whitespace-nowrap text-sm">
                 <Plus size={18} className="group-hover:rotate-90 transition-transform" /> New Project
             </Link>
         </div>

         {/* Projects Grid */}
         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
            {!projects || projects.length === 0 ? (
                <div className="col-span-full text-center glass-card border-dashed border-white/20 p-16 rounded-3xl font-sans text-gray-400 text-sm">
                   The gallery is currently empty. Be the first to deploy!
                </div>
            ) : (
                projects.map((item) => (
                    <div key={item.id} className="glass-card glass-card-hover rounded-2xl overflow-hidden flex flex-col group transition-all relative">
                        
                        {/* Decorative Top Gradient */}
                        <div className="h-1.5 w-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 opacity-80" />
                        
                        {/* Card Header */}
                        <div className="p-6 border-b border-white/5 bg-black/10 flex flex-col gap-2 relative overflow-hidden">
                            
                            <div className="flex items-start justify-between relative z-10">
                               <h3 className="text-white font-bold text-xl font-sans tracking-tight truncate mr-2 flex-1 group-hover:text-blue-300 transition-colors" title={item.title}>
                                   {item.title}
                               </h3>
                               <div className="flex items-center gap-3 shrink-0">
                                  {item.github_link && (
                                     <a href={item.github_link} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors bg-white/5 hover:bg-white/10 p-2 rounded-full border border-white/10" title="Source Code">
                                        <GitBranch size={16} />
                                     </a>
                                  )}
                                  {item.demo_link && (
                                     <a href={item.demo_link} target="_blank" rel="noreferrer" className="text-blue-400 hover:text-blue-300 transition-colors bg-blue-500/10 hover:bg-blue-500/20 p-2 rounded-full border border-blue-500/20" title="Live Demo">
                                        <Play size={16} fill="currentColor" className="ml-0.5" />
                                     </a>
                                  )}
                               </div>
                            </div>
                            <div className="text-xs text-gray-400 font-sans font-medium flex items-center gap-2 mt-1 relative z-10">
                               <span className="text-indigo-300">By {item.profiles?.name || 'Unknown'}</span>
                               <span className="w-1 h-1 rounded-full bg-gray-600"></span>
                               <span>{item.profiles?.department}</span>
                            </div>
                        </div>

                        {/* Card Body */}
                        <div className="p-6 flex-1 flex flex-col">
                            <p className="text-sm text-gray-300 font-sans leading-relaxed mb-6 line-clamp-3 flex-1">
                                {item.description}
                            </p>
                            
                            {/* Tech Stack Tags */}
                            <div className="flex flex-wrap gap-2 mt-auto">
                               {item.tech_stack?.length > 0 ? (
                                   item.tech_stack.map((tech: string, i: number) => (
                                       <span key={i} className="text-[11px] font-medium font-sans px-2.5 py-1 bg-white/5 border border-white/10 text-gray-300 rounded-md">
                                          {tech}
                                       </span>
                                   ))
                               ) : (
                                   <span className="text-[11px] font-medium text-gray-500 border border-transparent px-1 py-1">No tags available</span>
                               )}
                            </div>
                        </div>

                        {/* Card Footer */}
                        <div className="bg-black/20 border-t border-white/5 px-6 py-4 flex justify-between items-center text-xs font-sans text-gray-400 font-medium">
                            <div className="flex items-center gap-4">
                               <div className="flex items-center gap-1.5 transition-colors group/star text-gray-300">
                                  <Star size={14} className="group-hover/star:fill-yellow-400 group-hover/star:text-yellow-400 transition-all" />
                                  <span>{item.stars || 0}</span>
                               </div>
                               <span>{new Date(item.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                            </div>
                            
                            <Link href={`/projects/${item.id}`} className="flex items-center gap-1.5 text-blue-400 hover:text-blue-300 transition-colors font-semibold group/link">
                               Details <ExternalLink size={14} className="group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 transition-transform" />
                            </Link>
                        </div>
                    </div>
                ))
            )}
         </div>

      </div>
    </div>
  )
}
