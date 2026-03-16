import type { Metadata } from 'next'
import { JetBrains_Mono, Inter } from 'next/font/google'
import './globals.css'
import Link from 'next/link'
import { Terminal, Trophy, FolderGit2, Shield, Sparkles, LogIn } from 'lucide-react'

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ['latin'],
  variable: '--font-jetbrains',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'Enigma | The Cyber Platform',
  description: 'The premier platform for CSE students',
}

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 pointer-events-none">
      <div className="max-w-6xl mx-auto flex items-center justify-between pointer-events-auto">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
           <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <Sparkles size={20} className="text-white animate-pulse-slow" />
           </div>
           <span className="font-sans font-black text-2xl tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-white/60">
             Enigma
           </span>
        </Link>
        
        {/* Navigation Links */}
        <div className="hidden md:flex items-center mx-auto glass-panel px-8 py-3 rounded-full gap-8 font-sans text-sm font-medium shadow-xl">
           <Link href="/achievements" className="text-gray-300 hover:text-white transition-all flex items-center gap-2 hover:translate-y-[-1px]">
              <Trophy size={16} className="text-indigo-400" /> Achievements
           </Link>
           <Link href="/projects" className="text-gray-300 hover:text-white transition-all flex items-center gap-2 hover:translate-y-[-1px]">
              <FolderGit2 size={16} className="text-blue-400" /> Projects
           </Link>
           <Link href="/leaderboard" className="text-gray-300 hover:text-white transition-all flex items-center gap-2 hover:translate-y-[-1px]">
              <Shield size={16} className="text-purple-400" /> Leaderboard
           </Link>
           <Link href="/opportunities" className="text-gray-300 hover:text-white transition-all flex items-center gap-2 hover:translate-y-[-1px]">
              <Sparkles size={16} className="text-pink-400" /> Opportunities
           </Link>
        </div>

        {/* Auth / Admin actions */}
        <div className="flex items-center gap-4">
           {/* We'll handle exact login state dynamically in the components or layout, for MVP a basic login link works */}
           <Link href="/login" className="px-6 py-2.5 rounded-full bg-white text-black font-semibold font-sans text-sm hover:scale-105 transition-all shadow-[0_0_20px_rgba(255,255,255,0.3)] flex items-center gap-2">
             <LogIn size={16} /> Get Started
           </Link>
        </div>

      </div>
    </nav>
  )
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${jetbrainsMono.variable} ${inter.variable} dark`}>
      <body className="bg-[#050508] text-gray-200 font-sans antialiased overflow-x-hidden min-h-screen selection:bg-indigo-500/30 relative">
        
        {/* Background Ambient Glows - Aurora Effect */}
        <div className="fixed top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-indigo-600/10 blur-[120px] pointer-events-none -z-10 animate-pulse-slow" />
        <div className="fixed bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-purple-600/10 blur-[120px] pointer-events-none -z-10 animate-pulse-slow" style={{ animationDelay: '4s' }} />

        <Navbar />
        
        {/* Main Content Area */}
        <main className="pt-24 min-h-screen flex flex-col relative z-0">
           {children}
        </main>
      </body>
    </html>
  )
}
