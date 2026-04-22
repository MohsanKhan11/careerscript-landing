'use client'

import { FileText } from 'lucide-react'

const footerLinks = [
  {
    title: 'Platform',
    items: [
      { label: 'AI Resume Builder', href: '/#resume-ai' },
      { label: 'Job Board', href: '/#jobs' },
      { label: 'Application Tracker', href: '/#platform' },
      { label: 'Interview Coach', href: '/#interview' },
      { label: 'Career Analytics', href: '/#platform' },
      { label: 'Cover Letter AI', href: '/#platform' },
    ],
  },
  {
    title: 'Resources',
    items: [
      { label: 'Blog', href: '/blog' },
      { label: 'Career Guides', href: '/blog' },
      { label: 'Resume Templates', href: '/blog' },
      { label: 'Interview Tips', href: '/blog' },
      { label: 'Salary Data', href: '/blog' },
      { label: 'Success Stories', href: '/blog' },
    ],
  },
  {
    title: 'Company',
    items: [
      { label: 'About', href: '/about' },
      { label: 'Careers', href: '/careers' },
      { label: 'Press', href: '/about' },
      { label: 'Partners', href: '/contact' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Legal',
    items: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
      { label: 'Cookie Policy', href: '/cookies' },
      { label: 'Security', href: '/security' },
      { label: 'GDPR', href: '/privacy' },
    ],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-[hsl(var(--border))] py-10 sm:py-12 px-4 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 sm:gap-8 mb-10">
          <div className="col-span-2 sm:col-span-3 md:col-span-1">
            <a href="/" className="flex items-center gap-2 mb-3">
              <div className="flex h-6 w-6 items-center justify-center rounded-md bg-[hsl(var(--primary))]">
                <FileText className="h-3 w-3 text-white" />
              </div>
              <span className="text-[13px] font-semibold">CareerScript</span>
            </a>
            <p className="text-[10px] text-[hsl(var(--muted-foreground))] leading-relaxed">
              AI-powered career intelligence platform.
            </p>
          </div>
          {footerLinks.map((col) => (
            <div key={col.title}>
              <h4 className="text-[10px] font-semibold uppercase tracking-wider mb-3">{col.title}</h4>
              <div className="space-y-1.5">
                {col.items.map((item) => (
                  <a key={item.label} href={item.href} className="block text-[11px] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors">
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="border-t border-[hsl(var(--border))] pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[10px] text-[hsl(var(--muted-foreground))] opacity-50">&copy; {new Date().getFullYear()} CareerScript. All rights reserved.</p>
          <div className="flex items-center gap-4 text-[10px] text-[hsl(var(--muted-foreground))]">
            <a href="#" className="hover:text-[hsl(var(--foreground))] transition-colors">Twitter</a>
            <a href="#" className="hover:text-[hsl(var(--foreground))] transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-[hsl(var(--foreground))] transition-colors">GitHub</a>
            <a href="#" className="hover:text-[hsl(var(--foreground))] transition-colors">Discord</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
