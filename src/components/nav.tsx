'use client'

import { FileText } from 'lucide-react'
import { ThemeToggle } from './theme-toggle'
import { motion } from 'framer-motion'

export function Nav() {
  return (
    <motion.nav
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
      className="fixed top-0 left-0 right-0 z-50 bg-[hsl(var(--background))]/80 backdrop-blur-md border-b border-[hsl(var(--border))]"
    >
      <div className="mx-auto max-w-6xl px-6 h-14 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[hsl(var(--primary))]">
            <FileText className="h-3.5 w-3.5 text-white" />
          </div>
          <span className="text-sm font-semibold tracking-tight">CareerScript</span>
        </a>
        <div className="hidden md:flex items-center gap-1">
          {[
            { label: 'AI Resume', href: '/#resume-ai' },
            { label: 'Job Board', href: '/#jobs' },
            { label: 'Interview AI', href: '/#interview' },
            { label: 'Pricing', href: '/pricing' },
          ].map((item) => (
            <a key={item.label} href={item.href} className="px-3 py-1.5 text-[13px] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors rounded-md hover:bg-[hsl(var(--muted))]/50">
              {item.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a href="/signin" className="hidden sm:inline-flex px-3 py-1.5 text-[13px] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors">
            Sign in
          </a>
          <a href="/signup" className="btn-primary !text-[13px] !px-4 !py-2">
            Get started free
          </a>
        </div>
      </div>
    </motion.nav>
  )
}
