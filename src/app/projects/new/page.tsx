'use client'

import { useState } from 'react'
import { submitProject } from '@/app/projects/new/actions'
import { Link as LinkIcon, GitMerge, Send, LayoutTemplate } from 'lucide-react'

export default function AddProjectPage() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const formData = new FormData(e.currentTarget)
    const result = await submitProject(formData)

    if (result && result.error) {
      setError(result.error)
      setLoading(false)
    }
  }

  return (
    <div className="flex-1 w-full flex flex-col items-center justify-start p-6 overflow-y-auto relative min-h-screen z-10">

      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[150px] pointer-events-none z-0 animate-pulse-slow" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[150px] pointer-events-none z-0 animate-pulse-slow" style={{ animationDelay: '3s' }} />

      <div className="w-full max-w-2xl glass-card rounded-3xl mt-10 mb-20 p-8 md:p-12 relative z-10">

        <div className="flex flex-col items-center text-center space-y-4 mb-10 pb-8 border-b border-white/10">
           <div className="w-16 h-16 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl flex items-center justify-center mb-2 border border-blue-500/30 shadow-inner">
              <LayoutTemplate size={28} className="text-blue-400" />
           </div>
           <div>
               <h2 className="text-3xl font-black text-white tracking-tight mb-2">Deploy Project</h2>
               <p className="text-sm text-gray-400 font-sans leading-relaxed">
                  Showcase your work to the Enigma community.
                  <br />
                  <span className="text-xs text-blue-300">Fields marked with * are required.</span>
               </p>
           </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Title */}
          <div className="space-y-2">
            <label htmlFor="title" className="text-sm font-semibold text-gray-300 ml-1">
              Project Title <span className="text-pink-500">*</span>
            </label>
            <input
              id="title" name="title" type="text" required
              placeholder="e.g., AI Crop Disease Detection"
              className="w-full bg-black/20 border border-white/10 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all placeholder:text-gray-600 font-sans text-sm backdrop-blur-sm"
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <label htmlFor="description" className="text-sm font-semibold text-gray-300 ml-1">
              Description <span className="text-pink-500">*</span>
            </label>
            <textarea
              id="description" name="description" required rows={4}
              placeholder="Briefly explain what your project does..."
              className="w-full bg-black/20 border border-white/10 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all placeholder:text-gray-600 font-sans text-sm backdrop-blur-sm resize-y"
            />
          </div>

          {/* Tech Stack */}
          <div className="space-y-2">
            <label htmlFor="tech_stack" className="text-sm font-semibold text-gray-300 ml-1 flex justify-between items-center">
              <span>Technologies Used <span className="text-pink-500">*</span></span>
              <span className="text-xs text-blue-400 font-normal">Comma separated</span>
            </label>
            <input
              id="tech_stack" name="tech_stack" type="text" required
              placeholder="Python, Next.js, TensorFlow"
              className="w-full bg-black/20 border border-white/10 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all placeholder:text-gray-600 font-sans text-sm backdrop-blur-sm"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            {/* GitHub Link */}
            <div className="space-y-2">
              <label htmlFor="github_link" className="flex items-center gap-2 text-sm font-semibold text-gray-300 ml-1">
                <GitMerge size={16} className="text-gray-400" /> GitHub URL
              </label>
              <input
                id="github_link" name="github_link" type="url"
                placeholder="https://github.com/..."
                className="w-full bg-black/20 border border-white/10 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all placeholder:text-gray-600 font-sans text-sm backdrop-blur-sm"
              />
            </div>

            {/* Demo Link */}
            <div className="space-y-2">
              <label htmlFor="demo_link" className="flex items-center gap-2 text-sm font-semibold text-gray-300 ml-1">
                <LinkIcon size={16} className="text-gray-400" /> Live Demo URL
              </label>
              <input
                id="demo_link" name="demo_link" type="url"
                placeholder="https://yourproject.com"
                className="w-full bg-black/20 border border-white/10 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all placeholder:text-gray-600 font-sans text-sm backdrop-blur-sm"
              />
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
                <span className="animate-pulse">Deploying...</span>
              ) : (
                <>Submit Project <Send size={18} className="ml-1" /></>
              )}
            </button>
          </div>

        </form>
      </div>
    </div>
  )
}
