'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { FileJson, FileCode, FileText, User, X } from 'lucide-react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs))
}

const routeTabMapping: Record<string, { name: string, icon: any, color: string }> = {
  '/': { name: 'README.md', icon: FileText, color: 'text-blue-400' },
  '/achievements': { name: 'achievements.tsx', icon: FileCode, color: 'text-yellow-400' },
  '/projects': { name: 'projects.tsx', icon: FileCode, color: 'text-yellow-400' },
  '/opportunities': { name: 'opportunities.json', icon: FileJson, color: 'text-green-400' },
  '/students': { name: 'students.config.ts', icon: FileCode, color: 'text-blue-500' },
  '/profile': { name: '.profile', icon: User, color: 'text-gray-400' },
  '/login': { name: 'login.tsx', icon: FileCode, color: 'text-yellow-400' },
}

export function TopTabs() {
  const pathname = usePathname()
  
  // Find the current tab. Exact match or base path.
  let currentTabInfo = routeTabMapping[pathname]
  
  if (!currentTabInfo && pathname !== '/') {
      const baseRoute = '/' + pathname.split('/')[1]
      currentTabInfo = routeTabMapping[baseRoute]
  }

  // Fallback if not mapped
  if (!currentTabInfo) {
      currentTabInfo = { name: `[${pathname.replace('/', '')}].tsx`, icon: FileCode, color: 'text-yellow-400' }
  }

  const Icon = currentTabInfo.icon

  return (
    <div className="h-[35px] bg-[#2D2D2D] flex items-center overflow-x-auto shrink-0 font-mono text-sm hide-scrollbar">
      {/* Active Tab */}
      <div className="flex items-center h-full bg-[#1E1E1E] px-4 min-w-[150px] border-t border-t-[#007ACC] group border-r border-r-[#2D2D2D] border-b border-b-transparent relative">
        <Icon size={14} className={cn("mr-2", currentTabInfo.color)} />
        <span className="text-[#E2C08D] truncate pr-4">{currentTabInfo.name}</span>
        <button className="absolute right-2 opacity-0 group-hover:opacity-100 hover:bg-[#333333] rounded-md p-[2px] transition-opacity">
            <X size={14} className="text-gray-400" />
        </button>
      </div>
      
      {/* Mock Inactive Tab to simulate IDE */}
      {pathname !== '/' && (
          <Link href="/" className="flex items-center h-full px-4 min-w-[150px] border-r border-[#333333] group border-b border-b-[#2D2D2D] text-gray-400 hover:bg-[#2A2D2E] transition-colors relative">
            <FileText size={14} className="mr-2 text-blue-400" />
            <span className="truncate pr-4">README.md</span>
            <button className="absolute right-2 opacity-0 group-hover:opacity-100 hover:bg-[#3E3E42] rounded-md p-[2px] transition-opacity">
                <X size={14} className="text-gray-400" />
            </button>
          </Link>
      )}

       {/* Breadcrumbs */}
       <div className="flex-1 px-4 flex items-center text-[#858585] text-xs">
           <span className="hover:text-[#D4D4D4] cursor-pointer">enigma</span>
           <span className="mx-1">›</span>
           <span className="hover:text-[#D4D4D4] cursor-pointer">src</span>
           <span className="mx-1">›</span>
           <span className="hover:text-[#D4D4D4] cursor-pointer">app</span>
           <span className="mx-1">›</span>
           <span className="text-[#D4D4D4]">{currentTabInfo.name}</span>
       </div>
    </div>
  )
}
