'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronDown, ChevronRight, FileJson, FileCode, FileText, User } from 'lucide-react'
import { useState } from 'react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs))
}

export function Sidebar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(true)

  const navItems = [
    { name: 'README.md', path: '/', icon: FileText, color: 'text-blue-400' },
    { name: 'achievements.tsx', path: '/achievements', icon: FileCode, color: 'text-yellow-400' },
    { name: 'projects.tsx', path: '/projects', icon: FileCode, color: 'text-yellow-400' },
    { name: 'opportunities.json', path: '/opportunities', icon: FileJson, color: 'text-green-400' },
    { name: 'students.config.ts', path: '/students', icon: FileCode, color: 'text-blue-500' },
    { name: '.profile', path: '/profile', icon: User, color: 'text-gray-400' },
  ]

  return (
    <aside className="w-64 bg-[#252526] text-[#CCCCCC] h-screen flex flex-col border-r border-[#333333] shrink-0 font-mono text-sm select-none">
      {/* Sidebar Header */}
      <div className="h-10 flex items-center px-4 text-xs font-semibold tracking-wider text-[#A1A1A1]">
        EXPLORER
      </div>

      {/* ENIGMA Project Folder */}
      <div className="flex flex-col flex-1 overflow-y-auto">
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center w-full px-1 py-1 hover:bg-[#2A2D2E] focus:outline-none focus:bg-[#37373D] transition-colors"
        >
          {isOpen ? <ChevronDown size={16} className="mr-1" /> : <ChevronRight size={16} className="mr-1" />}
          <span className="font-bold">ENIGMA_PLATFORM</span>
        </button>

        {isOpen && (
          <div className="flex flex-col mt-1">
            {navItems.map((item) => {
              const isActive = pathname === item.path || (item.path !== '/' && pathname.startsWith(item.path))
              const Icon = item.icon
              return (
                <Link 
                  key={item.path} 
                  href={item.path}
                  className={cn(
                    "flex items-center w-full px-4 py-1 gap-2 hover:bg-[#2A2D2E] transition-colors cursor-pointer",
                    isActive && "bg-[#37373D] text-[#FFFFFF]"
                  )}
                >
                  <Icon size={16} className={cn(item.color)} />
                  <span className={cn("truncate", isActive ? "text-[#FFFFFF]" : "text-[#CCCCCC]")}>
                    {item.name}
                  </span>
                </Link>
              )
            })}
            
            {/* Auth Folder (Mock for now) */}
            <div className="mt-2">
              <div className="flex items-center w-full px-4 py-1 gap-2 text-[#CCCCCC]">
                 <ChevronRight size={16} className="opacity-0" />
                 <ChevronDown size={16} className="ml-[-24px] mr-1 text-gray-500" />
                 <span className="text-gray-400">auth</span>
              </div>
              <div className="pl-[42px] flex flex-col">
                 <Link href="/login" className="flex items-center w-full py-1 gap-2 hover:bg-[#2A2D2E] text-[#CCCCCC]">
                    <FileCode size={16} className="text-yellow-400" />
                    <span>login.tsx</span>
                 </Link>
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* Bottom Status (Simulated Git branch) */}
      <div className="h-8 bg-[#007ACC] text-white flex items-center px-3 text-xs justify-between mt-auto cursor-pointer hover:bg-[#1F8AD2]">
        <div className="flex items-center gap-1">
          <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor"><path fillRule="evenodd" d="M11.75 2.5a.75.75 0 100 1.5.75.75 0 000-1.5zm-2.25.75a2.25 2.25 0 113 2.122v5.256a2.251 2.251 0 11-1.5 0V5.372A2.25 2.25 0 019.5 3.25zM4.25 12a.75.75 0 100 1.5.75.75 0 000-1.5zm-2.25.75a2.25 2.25 0 113 2.122V7.563a2.251 2.251 0 11-1.5 0v3.811A2.25 2.25 0 012 12.75zM9.06 9.06a.75.75 0 01-1.06 0l-1.97-1.97v6.66a.75.75 0 01-1.5 0V7.09L2.56 9.06a.75.75 0 01-1.06-1.06l3.25-3.25a.75.75 0 011.06 0l3.25 3.25a.75.75 0 010 1.06z"></path></svg>
          main*
        </div>
        <div className="flex items-center gap-2">
          <span>Enigma Platform v1.0.0</span>
        </div>
      </div>
    </aside>
  )
}
