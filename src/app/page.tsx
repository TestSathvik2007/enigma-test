import { Code2, Zap, Trophy, ShieldAlert, ChevronRight, LayoutTemplate } from 'lucide-react'
import Link from 'next/link'

export default function Home() {
  return (
    <div className="flex flex-col items-center flex-1 w-full px-6 py-12 md:py-32 max-w-7xl mx-auto relative z-10">
      
      {/* Hero Section */}
      <div className="flex flex-col items-center text-center space-y-8 mb-32 relative z-10 w-full max-w-4xl">
         
         <div className="px-4 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 font-sans text-xs font-semibold mb-2 flex items-center gap-2 shadow-[0_0_20px_rgba(99,102,241,0.15)] drop-shadow-sm">
            <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse"></span>
            Enigma Platform Alpha v1.0
         </div>

         <h1 className="text-5xl md:text-7xl font-black tracking-tight text-white mb-2 leading-[1.1]">
            Elevate Your <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">Engineering Profile</span>
         </h1>
         
         <p className="text-lg md:text-xl text-gray-400 max-w-2xl font-sans font-light leading-relaxed">
            Welcome to <span className="text-gray-200 font-medium">Enigma</span>. Document your technical achievements, showcase your groundbreaking projects, and build an undeniable reputation.
         </p>

         <div className="flex flex-col sm:flex-row items-center gap-5 mt-8 w-full justify-center">
            <Link href="/login" className="px-8 py-4 bg-white text-black font-semibold hover:scale-105 transition-all rounded-full w-full sm:w-auto flex justify-center items-center gap-2 shadow-[0_0_30px_rgba(255,255,255,0.2)] text-base group">
               Get Started <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/projects" className="px-8 py-4 bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/10 text-white font-medium transition-all rounded-full w-full sm:w-auto hover:shadow-[0_0_20px_rgba(255,255,255,0.05)] text-base">
               Explore Gallery
            </Link>
         </div>

      </div>

      {/* Feature Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full relative z-10 mt-10">
         
         {/* Card 1 */}
         <div className="glass-card glass-card-hover p-8 rounded-2xl flex flex-col items-center text-center group">
            <div className="w-14 h-14 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center mb-6 border border-indigo-500/20 shadow-inner group-hover:scale-110 transition-transform duration-300">
               <Trophy className="text-indigo-400" size={28} />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Proof of Work</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
                Log your hackathons, certifications, and research papers as verifiable achievements on the global ledger.
            </p>
         </div>

         {/* Card 2 */}
         <div className="glass-card glass-card-hover p-8 rounded-2xl flex flex-col items-center text-center group md:-translate-y-6">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl flex items-center justify-center mb-6 border border-blue-500/20 shadow-inner group-hover:scale-110 transition-transform duration-300">
               <LayoutTemplate className="text-blue-400" size={28} />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Project Showcase</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
                Deploy your latest systems to the Enigma directory. Link your source code and live demos for public access.
            </p>
         </div>

         {/* Card 3 */}
         <div className="glass-card glass-card-hover p-8 rounded-2xl flex flex-col items-center text-center group">
            <div className="w-14 h-14 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl flex items-center justify-center mb-6 border border-purple-500/20 shadow-inner group-hover:scale-110 transition-transform duration-300">
               <Zap className="text-pink-400" size={28} />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Reputation Matrix</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
                Actions yield reputation points. Climb the ranks and earn the right to lead your department on the global matrix.
            </p>
         </div>

      </div>
    </div>
  )
}
