'use client'

import { useState } from 'react'
import { login } from './actions'
import { Lock, Sparkles, CheckCircle, AlertTriangle } from 'lucide-react'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState<{ type: 'idle' | 'success' | 'error', message: string }>({ type: 'idle', message: '' })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setStatus({ type: 'idle', message: '' })

    const formData = new FormData()
    formData.append('email', email)

    const result = await login(formData)

    if (result.error) {
      setStatus({ type: 'error', message: result.error })
    } else if (result.success) {
      setStatus({ type: 'success', message: 'Verification Magic Link sent! Check your student email.' })
      setEmail('')
    }
    
    setLoading(false)
  }

  return (
    <div className="flex-1 w-full flex items-center justify-center p-4 relative overflow-hidden min-h-[calc(100vh-80px)] z-10">
      
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none z-0 animate-pulse-slow" />

      <div className="w-full max-w-md glass-card p-10 rounded-3xl z-10 relative">
        
        <div className="flex flex-col items-center text-center space-y-4 mb-8">
           <div className="w-16 h-16 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center mb-2 border border-indigo-500/30 shadow-inner">
              <Lock size={28} className="text-indigo-400" />
           </div>
           <div>
               <h2 className="text-2xl font-black text-white tracking-tight mb-2">Secure Authentication</h2>
               <p className="text-sm text-gray-400 font-sans leading-relaxed">
                  Enter your official <span className="text-indigo-300 font-medium">@jainuniversity.ac.in</span> email to receive a magic access link.
               </p>
           </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
           <div className="relative group">
               <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors group-focus-within:text-indigo-400 text-gray-500">
                  <Sparkles size={18} />
               </div>
               <input
                 id="email"
                 name="email"
                 type="email"
                 value={email}
                 onChange={(e) => setEmail(e.target.value)}
                 placeholder="name@jainuniversity.ac.in"
                 required
                 className="w-full bg-black/20 border border-white/10 text-white pl-12 pr-4 py-3.5 rounded-xl focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all placeholder:text-gray-500 font-sans text-sm backdrop-blur-sm"
               />
           </div>

           {status.type === 'error' && (
               <div className="text-pink-400 flex items-start gap-3 bg-pink-500/10 p-4 rounded-xl border border-pink-500/20">
                  <AlertTriangle size={18} className="shrink-0 mt-0.5" />
                  <span className="text-sm font-medium leading-relaxed">{status.message}</span>
               </div>
           )}

           {status.type === 'success' && (
               <div className="text-emerald-400 flex items-start gap-3 bg-emerald-500/10 p-4 rounded-xl border border-emerald-500/20">
                  <CheckCircle size={18} className="shrink-0 mt-0.5" />
                  <span className="text-sm font-medium leading-relaxed">{status.message}</span>
               </div>
           )}

           <button
             type="submit"
             disabled={loading}
             className="w-full bg-white text-black hover:bg-gray-100 disabled:bg-white/10 disabled:text-gray-500 py-3.5 rounded-xl font-bold transition-all duration-300 shadow-[0_4px_14px_0_rgba(255,255,255,0.1)] hover:shadow-[0_6px_20px_rgba(255,255,255,0.2)] hover:-translate-y-0.5 flex justify-center items-center gap-2"
           >
              {loading ? (
                 <span className="animate-pulse">Sending Link...</span>
              ) : (
                 "Continue to Enigma"
              )}
           </button>
        </form>

      </div>

    </div>
  )
}
