'use client'

import { useState } from 'react'
import { submitAchievement } from './actions'
import { Trophy, List, AlignLeft, Image as ImageIcon, Send } from 'lucide-react'

export default function SubmitAchievementPage() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    
    const formData = new FormData(e.currentTarget)
    const result = await submitAchievement(formData)
    
    if (result && result.error) {
      setError(result.error)
      setLoading(false)
    }
  }

  return (
    <div className="flex-1 w-full flex flex-col items-center justify-start p-6 overflow-y-auto relative min-h-screen z-10">
      
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[150px] pointer-events-none z-0 animate-pulse-slow" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[150px] pointer-events-none z-0 animate-pulse-slow" style={{ animationDelay: '3s' }} />

      <div className="w-full max-w-2xl glass-card rounded-3xl mt-10 mb-20 p-8 md:p-12 relative z-10">
        
        <div className="flex flex-col items-center text-center space-y-4 mb-10 pb-8 border-b border-white/10">
           <div className="w-16 h-16 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center mb-2 border border-indigo-500/30 shadow-inner">
              <Trophy size={28} className="text-indigo-400" />
           </div>
           <div>
               <h2 className="text-3xl font-black text-white tracking-tight mb-2">Record Achievement</h2>
               <p className="text-sm text-gray-400 font-sans leading-relaxed">
                  Document your academic and extracurricular successes.
                  <br />
                  <span className="text-xs text-indigo-300">Submissions carefully reviewed by Enigma Moderators.</span>
               </p>
           </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">

            {/* Title */}
            <div className="space-y-2">
                <label htmlFor="title" className="text-sm font-semibold text-gray-300 ml-1">
                    Achievement Title <span className="text-pink-500">*</span>
                </label>
                <input
                    id="title" name="title" type="text" required
                    placeholder="e.g., Smart India Hackathon 2024 Winner"
                    className="w-full bg-black/20 border border-white/10 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all placeholder:text-gray-600 font-sans text-sm backdrop-blur-sm"
                />
            </div>

            {/* Category */}
            <div className="space-y-2">
                <label htmlFor="category" className="flex items-center gap-2 text-sm font-semibold text-gray-300 ml-1">
                    Category <span className="text-pink-500">*</span>
                </label>
                <div className="relative">
                    <select
                        id="category" name="category" required
                        className="w-full bg-black/20 border border-white/10 text-gray-200 px-4 py-3 rounded-xl focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all appearance-none font-sans text-sm backdrop-blur-sm cursor-pointer"
                    >
                        <option value="" className="bg-gray-900 text-gray-400">Select Domain...</option>
                        <option value="Hackathon" className="bg-gray-900">Hackathon</option>
                        <option value="Certification" className="bg-gray-900">Certification</option>
                        <option value="Research Paper" className="bg-gray-900">Research Paper</option>
                        <option value="Open Source" className="bg-gray-900">Open Source Contribution</option>
                        <option value="Competition" className="bg-gray-900">Coding Competition</option>
                        <option value="Other" className="bg-gray-900">Other</option>
                    </select>
                    <List size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
                </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
                <label htmlFor="description" className="flex items-center gap-2 text-sm font-semibold text-gray-300 ml-1">
                    Description <span className="text-pink-500">*</span>
                </label>
                <textarea
                    id="description" name="description" required rows={4}
                    placeholder="Describe your role, impact, and what you accomplished..."
                    className="w-full bg-black/20 border border-white/10 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all placeholder:text-gray-600 font-sans text-sm backdrop-blur-sm resize-y"
                />
            </div>

            {/* Image URL */}
            <div className="space-y-2">
                <label htmlFor="image_url" className="flex items-center gap-2 text-sm font-semibold text-gray-300 ml-1">
                    Proof Link (URL)
                </label>
                <div className="relative">
                    <input
                        id="image_url" name="image_url" type="url"
                        placeholder="https://drive.google.com/..."
                        className="w-full bg-black/20 border border-white/10 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all placeholder:text-gray-600 font-sans text-sm backdrop-blur-sm pl-10"
                    />
                    <ImageIcon size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                </div>
            </div>
            
            {error && (
                <div className="text-pink-400 flex items-start gap-3 bg-pink-500/10 p-4 rounded-xl border border-pink-500/20 text-sm mt-6 mb-2">
                   {error}
                </div>
            )}

            <div className="pt-8 mt-4 border-t border-white/10">
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-white text-black hover:bg-gray-100 disabled:bg-white/10 disabled:text-gray-500 py-4 rounded-xl font-bold transition-all duration-300 shadow-[0_4px_14px_0_rgba(255,255,255,0.1)] hover:shadow-[0_6px_20px_rgba(255,255,255,0.2)] hover:-translate-y-0.5 flex justify-center items-center gap-2 text-base"
                >
                    {loading ? (
                        <span className="animate-pulse">Submitting Record...</span>
                    ) : (
                        <>Submit for Review <Send size={18} className="ml-1" /></>
                    )}
                </button>
            </div>

        </form>
      </div>
    </div>
  )
}
