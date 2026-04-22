'use client'

import { useState } from 'react'
import { FileText, Menu, X } from 'lucide-react'
import { ThemeToggle } from './theme-toggle'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { label: 'AI Resume', href: '/#resume-ai' },
  { label: 'Job Board', href: '/#jobs' },
  { label: 'Interview AI', href: '/#interview' },
  { label: 'Pricing', href: '/pricing' },
]

export function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <motion.nav
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
        className="fixed top-0 left-0 right-0 z-50 bg-[hsl(var(--background))]/80 backdrop-blur-md border-b border-[hsl(var(--border))]"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-14 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[hsl(var(--primary))]">
              <FileText className="h-3.5 w-3.5 text-white" />
            </div>
            <span className="text-sm font-semibold tracking-tight">CareerScript</span>
          </a>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((item) => (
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
            <a href="/signup" className="hidden sm:inline-flex btn-primary !text-[13px] !px-4 !py-2">
              Get started free
            </a>
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] hover:bg-[hsl(var(--muted))]/50 transition-colors"
              aria-label="Toggle menu"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-14 z-40 md:hidden bg-[hsl(var(--background))] border-b border-[hsl(var(--border))] shadow-lg"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block px-3 py-2.5 text-[14px] font-medium text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] hover:bg-[hsl(var(--muted))]/50 rounded-lg transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <div className="border-t border-[hsl(var(--border))] mt-2 pt-3 space-y-2">
                <a href="/signin" className="block px-3 py-2.5 text-[14px] font-medium text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] hover:bg-[hsl(var(--muted))]/50 rounded-lg transition-colors">
                  Sign in
                </a>
                <a href="/signup" className="btn-primary !text-[14px] w-full justify-center">
                  Get started free
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
