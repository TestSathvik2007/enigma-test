'use client'

import { useState } from 'react'
import { setupProfile } from './actions'
import { User, Hash, GitBranch, Linkedin, Code, Zap } from 'lucide-react'

export default function ProfileSetupPage() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    
    const formData = new FormData(e.currentTarget)
    const result = await setupProfile(formData)
    
    if (result && result.error) {
      setError(result.error)
      setLoading(false)
    }
  }

  return (
    <div className="flex-1 w-full flex items-center justify-center p-4 relative overflow-y-auto min-h-[calc(100vh-80px)] z-10">
      
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[120px] pointer-events-none z-0 animate-pulse-slow" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none z-0 animate-pulse-slow" style={{ animationDelay: '3s' }} />

      <div className="w-full max-w-3xl glass-card rounded-3xl overflow-hidden z-10 relative mt-10 mb-20 p-8 md:p-12">
        
        <div className="flex flex-col items-center text-center space-y-4 mb-10 pb-8 border-b border-white/10">
           <div className="w-16 h-16 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center mb-2 border border-indigo-500/30 shadow-inner">
              <User size={28} className="text-indigo-400" />
           </div>
           <div>
               <h2 className="text-3xl font-black text-white tracking-tight mb-2">Build Your Identity</h2>
               <p className="text-sm text-gray-400 font-sans leading-relaxed">
                  Complete your profile to unlock full access to the Enigma platform.
                  <br />
                  <span className="text-xs text-indigo-300">Fields marked with * are required.</span>
               </p>
           </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-semibold text-gray-300 ml-1">
                        Full Name <span className="text-pink-500">*</span>
                    </label>
                    <input
                      id="name" name="name" type="text" required
                      placeholder="John Doe"
                      className="w-full bg-black/20 border border-white/10 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all placeholder:text-gray-600 font-sans text-sm backdrop-blur-sm"
                    />
                </div>

                {/* USN */}
                <div className="space-y-2">
                    <label htmlFor="usn" className="text-sm font-semibold text-gray-300 ml-1">
                        University ID (USN) <span className="text-pink-500">*</span>
                    </label>
                    <input
                      id="usn" name="usn" type="text" required
                      placeholder="2JUXXXXXXXX"
                      className="w-full bg-black/20 border border-white/10 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all placeholder:text-gray-600 font-sans text-sm backdrop-blur-sm uppercase"
                    />
                </div>

                {/* Department */}
                <div className="space-y-2">
                    <label htmlFor="department" className="text-sm font-semibold text-gray-300 ml-1">
                        Department <span className="text-pink-500">*</span>
                    </label>
                    <select
                        id="department" name="department" required
                        className="w-full bg-[#0A0A10] md:bg-black/20 border border-white/10 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all font-sans text-sm backdrop-blur-sm appearance-none"
                    >
                        <option value="" className="bg-[#0A0A10]">Select Option...</option>
                        <option value="CSE Core" className="bg-[#0A0A10]">CSE Core</option>
                        <option value="CSE AI/ML" className="bg-[#0A0A10]">CSE AI/ML</option>
                        <option value="CSE Data Science" className="bg-[#0A0A10]">CSE Data Science</option>
                        <option value="CSE Cyber Security" className="bg-[#0A0A10]">CSE Cyber Security</option>
                        <option value="CSE Cloud" className="bg-[#0A0A10]">CSE Cloud</option>
                    </select>
                </div>

                {/* Year */}
                <div className="space-y-2">
                    <label htmlFor="year" className="text-sm font-semibold text-gray-300 ml-1">
                        Current Year <span className="text-pink-500">*</span>
                    </label>
                    <select
                        id="year" name="year" required
                        className="w-full bg-[#0A0A10] md:bg-black/20 border border-white/10 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all font-sans text-sm backdrop-blur-sm appearance-none"
                    >
                        <option value="" className="bg-[#0A0A10]">Select Option...</option>
                        <option value="1st Year" className="bg-[#0A0A10]">1st Year</option>
                        <option value="2nd Year" className="bg-[#0A0A10]">2nd Year</option>
                        <option value="3rd Year" className="bg-[#0A0A10]">3rd Year</option>
                        <option value="4th Year" className="bg-[#0A0A10]">4th Year</option>
                    </select>
                </div>
            </div>

            {/* Skills */}
            <div className="space-y-2 pt-4">
                <label htmlFor="skills" className="text-sm font-semibold text-gray-300 ml-1 flex items-center justify-between">
                    <span>Technical Skills <span className="text-pink-500">*</span></span>
                    <span className="text-xs text-indigo-400 font-normal">Comma separated</span>
                </label>
                <input
                  id="skills" name="skills" type="text" required
                  placeholder="React, Next.js, Machine Learning, Cyber Security"
                  className="w-full bg-black/20 border border-white/10 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all placeholder:text-gray-600 font-sans text-sm backdrop-blur-sm"
                />
            </div>

            {/* Social Links */}
            <div className="pt-6 border-t border-white/10 mt-8 space-y-6">
                <h3 className="text-lg font-bold text-white mb-4">External Links</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* GitHub */}
                  <div className="space-y-2">
                      <label htmlFor="github" className="flex items-center gap-2 text-sm font-semibold text-gray-300 ml-1">
                          <GitBranch size={16} className="text-indigo-400"/> GitHub Username
                      </label>
                      <div className="flex bg-black/20 border border-white/10 rounded-xl focus-within:border-indigo-500/50 focus-within:ring-1 focus-within:ring-indigo-500/50 transition-all backdrop-blur-sm overflow-hidden text-sm">
                          <span className="px-4 py-3 text-gray-500 select-none bg-black/40 border-r border-white/10">
                            github.com/
                          </span>
                          <input
                            id="github" name="github" type="text"
                            placeholder="username"
                            className="w-full bg-transparent text-white px-3 py-3 focus:outline-none placeholder:text-gray-600"
                          />
                      </div>
                  </div>

                  {/* LinkedIn */}
                  <div className="space-y-2">
                      <label htmlFor="linkedin" className="flex items-center gap-2 text-sm font-semibold text-gray-300 ml-1">
                          <Linkedin size={16} className="text-blue-400"/> LinkedIn Username
                      </label>
                      <div className="flex bg-black/20 border border-white/10 rounded-xl focus-within:border-indigo-500/50 focus-within:ring-1 focus-within:ring-indigo-500/50 transition-all backdrop-blur-sm overflow-hidden text-sm">
                          <span className="px-4 py-3 text-gray-500 select-none bg-black/40 border-r border-white/10">
                            linkedin.com/in/
                          </span>
                          <input
                            id="linkedin" name="linkedin" type="text"
                            placeholder="username"
                            className="w-full bg-transparent text-white px-3 py-3 focus:outline-none placeholder:text-gray-600"
                          />
                      </div>
                  </div>
                </div>
            </div>
            
            {error && (
                <div className="text-pink-400 flex items-start gap-3 bg-pink-500/10 p-4 rounded-xl border border-pink-500/20 text-sm mt-6">
                    {error}
                </div>
            )}

            <div className="pt-8">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-white text-black hover:bg-gray-100 disabled:bg-white/10 disabled:text-gray-500 py-4 rounded-xl font-bold transition-all duration-300 shadow-[0_4px_14px_0_rgba(255,255,255,0.1)] hover:shadow-[0_6px_20px_rgba(255,255,255,0.2)] hover:-translate-y-0.5 flex justify-center items-center gap-2 text-base"
                >
                  {loading ? (
                      <span className="animate-pulse">Saving Profile...</span>
                  ) : (
                      <>Complete Setup</>
                  )}
                </button>
            </div>

        </form>
      </div>
    </div>
  )
}
