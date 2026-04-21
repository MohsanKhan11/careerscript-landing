'use client'

import {useEffect, useState} from 'react'
import {Moon, Sun} from 'lucide-react'

export function ThemeToggle() {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    
    if (savedTheme) {
      setTheme(savedTheme)
      document.documentElement.classList.toggle('light', savedTheme === 'light')
    } else if (!prefersDark) {
      setTheme('light')
      document.documentElement.classList.add('light')
    }
  }, [])

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(newTheme)
    localStorage.setItem('theme', newTheme)
    document.documentElement.classList.toggle('light', newTheme === 'light')
  }

  if (!mounted) {
    return <div className='w-12 h-12 rounded-xl bg-card border border-border' />
  }

  return (
    <button
      onClick={toggleTheme}
      className='group relative w-12 h-12 rounded-xl bg-card/50 backdrop-blur-xl border border-white/[0.08] hover:border-white/[0.15] hover:bg-card transition-all duration-300 flex items-center justify-center overflow-hidden'
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      data-hover
    >
      {/* Glow effect */}
      <div className='absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300'>
        <div className='absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent' />
      </div>

      {/* Icons */}
      <div className='relative'>
        <Sun 
          className={`w-5 h-5 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ${
            theme === 'dark' 
              ? 'opacity-0 rotate-90 scale-0' 
              : 'opacity-100 rotate-0 scale-100 text-amber-500'
          }`} 
        />
        <Moon 
          className={`w-5 h-5 transition-all duration-500 ${
            theme === 'dark' 
              ? 'opacity-100 rotate-0 scale-100 text-primary' 
              : 'opacity-0 -rotate-90 scale-0'
          }`} 
        />
      </div>
    </button>
  )
}
