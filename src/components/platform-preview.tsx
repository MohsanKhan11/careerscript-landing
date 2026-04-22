'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FileText, Briefcase, BarChart3, MessageSquare, Check,
  MapPin, Clock, Building2, Star, TrendingUp, Send,
  ChevronRight, Sparkles, ArrowUpRight
} from 'lucide-react'

const tabs = [
  { id: 'resume', label: 'Resume Builder', icon: FileText },
  { id: 'jobs', label: 'Job Board', icon: Briefcase },
  { id: 'tracker', label: 'Tracker', icon: BarChart3 },
  { id: 'interview', label: 'Interview Prep', icon: MessageSquare },
]

function ResumePanel() {
  return (
    <div className="grid md:grid-cols-2 md:divide-x divide-y md:divide-y-0 divide-[hsl(var(--border))] h-full">
      <div className="p-4 sm:p-5 space-y-3">
        <div className="text-[10px] font-semibold text-[hsl(var(--muted-foreground))] uppercase tracking-wider mb-3 flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-orange-400" /> Original
        </div>
        {['Managed a team of developers', 'Worked on improving system performance', 'Built backend services and APIs'].map((b, i) => (
          <div key={i} className="text-[12px] text-[hsl(var(--muted-foreground))] opacity-50 line-through flex gap-2">
            <span className="opacity-40 shrink-0">•</span>{b}
          </div>
        ))}
      </div>
      <div className="p-4 sm:p-5 space-y-3">
        <div className="text-[10px] font-semibold text-emerald-500 uppercase tracking-wider mb-3 flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> AI Enhanced
          <span className="ml-auto text-[9px] font-semibold bg-emerald-500/10 text-emerald-500 px-1.5 py-0.5 rounded">ATS 96/100</span>
        </div>
        {[
          'Led cross-functional team of 8 engineers, reducing deployment time by 74%',
          'Architected Redis caching layer, cutting API latency from 800ms to 120ms',
          'Designed payment APIs handling $2.3M monthly with 99.99% uptime',
        ].map((b, i) => (
          <div key={i} className="text-[12px] text-[hsl(var(--foreground))] opacity-75 flex gap-2">
            <Check className="h-3 w-3 text-emerald-500 mt-0.5 shrink-0" />{b}
          </div>
        ))}
      </div>
    </div>
  )
}

function JobsPanel() {
  const jobs = [
    { title: 'Senior Software Engineer', company: 'Stripe', location: 'San Francisco, CA', match: 94, salary: '$185K - $250K', posted: '2h ago', tags: ['React', 'TypeScript', 'Node.js'] },
    { title: 'Staff Frontend Engineer', company: 'Vercel', location: 'Remote', match: 91, salary: '$200K - $280K', posted: '5h ago', tags: ['Next.js', 'React', 'Edge'] },
    { title: 'Engineering Manager', company: 'Linear', location: 'Remote (US)', match: 87, salary: '$220K - $300K', posted: '1d ago', tags: ['Leadership', 'TypeScript', 'React'] },
  ]

  return (
    <div className="p-5 space-y-2.5">
      <div className="flex items-center justify-between mb-3">
        <div className="text-[10px] font-semibold text-[hsl(var(--muted-foreground))] uppercase tracking-wider">AI-Matched Jobs</div>
        <span className="text-[10px] text-[hsl(var(--primary))]">47 new matches</span>
      </div>
      {jobs.map((job, i) => (
        <div key={i} className="flex items-center gap-4 p-3 rounded-lg bg-[hsl(var(--background))] border border-[hsl(var(--border))] hover:border-[hsl(var(--primary))]/30 transition-colors group">
          <div className="w-9 h-9 rounded-lg bg-[hsl(var(--muted))] flex items-center justify-center shrink-0">
            <Building2 className="w-4 h-4 text-[hsl(var(--muted-foreground))]" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-[12px] font-semibold truncate">{job.title}</span>
              <span className="text-[9px] font-bold text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded shrink-0">{job.match}% match</span>
            </div>
            <div className="flex items-center gap-3 text-[10px] text-[hsl(var(--muted-foreground))] mt-0.5">
              <span>{job.company}</span>
              <span className="flex items-center gap-0.5"><MapPin className="w-2.5 h-2.5" />{job.location}</span>
              <span>{job.salary}</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-[9px] text-[hsl(var(--muted-foreground))]">{job.posted}</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[hsl(var(--muted-foreground))] opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        </div>
      ))}
    </div>
  )
}

function TrackerPanel() {
  const stages = [
    { name: 'Applied', count: 12, color: 'bg-blue-500' },
    { name: 'Screening', count: 5, color: 'bg-amber-500' },
    { name: 'Interview', count: 3, color: 'bg-purple-500' },
    { name: 'Offer', count: 1, color: 'bg-emerald-500' },
  ]

  const apps = [
    { company: 'Stripe', role: 'Senior SWE', stage: 'Interview', date: 'Apr 18', status: 'On-site scheduled' },
    { company: 'Vercel', role: 'Staff FE', stage: 'Screening', date: 'Apr 16', status: 'Recruiter call tomorrow' },
    { company: 'Linear', role: 'Eng Manager', stage: 'Applied', date: 'Apr 15', status: 'Under review' },
  ]

  return (
    <div className="p-5">
      <div className="flex gap-2 mb-4">
        {stages.map((s) => (
          <div key={s.name} className="flex-1 rounded-lg bg-[hsl(var(--background))] border border-[hsl(var(--border))] p-2.5 text-center">
            <div className="text-lg font-bold">{s.count}</div>
            <div className="text-[9px] text-[hsl(var(--muted-foreground))] uppercase tracking-wider flex items-center justify-center gap-1">
              <div className={`w-1.5 h-1.5 rounded-full ${s.color}`} />{s.name}
            </div>
          </div>
        ))}
      </div>
      <div className="space-y-2">
        {apps.map((a, i) => (
          <div key={i} className="flex items-center justify-between p-2.5 rounded-lg bg-[hsl(var(--background))] border border-[hsl(var(--border))]">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded bg-[hsl(var(--muted))] flex items-center justify-center text-[9px] font-bold text-[hsl(var(--muted-foreground))]">
                {a.company.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <div className="text-[11px] font-semibold">{a.company} · {a.role}</div>
                <div className="text-[9px] text-[hsl(var(--muted-foreground))]">{a.status}</div>
              </div>
            </div>
            <div className="text-[9px] text-[hsl(var(--muted-foreground))]">{a.date}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

function InterviewPanel() {
  const messages = [
    { role: 'ai' as const, text: 'Tell me about a time you had to make a difficult technical decision under pressure.' },
    { role: 'user' as const, text: 'At my previous company, we were migrating from a monolith to microservices and had a critical deadline...' },
    { role: 'ai' as const, text: 'Good start. Your response scores 7/10. To improve: quantify the impact of your decision, mention the stakeholders involved, and describe the specific trade-offs you evaluated. Here\'s a stronger version...' },
  ]

  return (
    <div className="p-5 space-y-3">
      <div className="flex items-center justify-between mb-2">
        <div className="text-[10px] font-semibold text-[hsl(var(--muted-foreground))] uppercase tracking-wider">AI Mock Interview</div>
        <span className="text-[10px] text-[hsl(var(--primary))] flex items-center gap-1"><Sparkles className="w-2.5 h-2.5" /> Behavioral Round</span>
      </div>
      {messages.map((m, i) => (
        <div key={i} className={`flex gap-2.5 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
          <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-[9px] font-bold ${
            m.role === 'ai' ? 'bg-[hsl(var(--primary))]/15 text-[hsl(var(--primary))]' : 'bg-[hsl(var(--muted))] text-[hsl(var(--muted-foreground))]'
          }`}>
            {m.role === 'ai' ? 'AI' : 'You'}
          </div>
          <div className={`rounded-xl px-3.5 py-2.5 text-[11px] leading-relaxed max-w-[85%] ${
            m.role === 'ai'
              ? 'bg-[hsl(var(--background))] border border-[hsl(var(--border))] text-[hsl(var(--foreground))] opacity-80'
              : 'bg-[hsl(var(--primary))]/10 text-[hsl(var(--foreground))] opacity-70'
          }`}>
            {m.text}
          </div>
        </div>
      ))}
    </div>
  )
}

const panels: Record<string, () => JSX.Element> = {
  resume: ResumePanel,
  jobs: JobsPanel,
  tracker: TrackerPanel,
  interview: InterviewPanel,
}

export function PlatformPreview() {
  const [active, setActive] = useState('resume')

  return (
    <div className="rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] overflow-hidden shadow-2xl shadow-black/10">
      {/* Browser bar */}
      <div className="flex items-center gap-2 px-4 py-2 border-b border-[hsl(var(--border))] bg-[hsl(var(--card))]">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[hsl(var(--muted-foreground))] opacity-15" />
          <div className="w-2.5 h-2.5 rounded-full bg-[hsl(var(--muted-foreground))] opacity-15" />
          <div className="w-2.5 h-2.5 rounded-full bg-[hsl(var(--muted-foreground))] opacity-15" />
        </div>
        <div className="flex-1 flex justify-center">
          <div className="flex items-center gap-1.5 px-3 py-0.5 rounded-md bg-[hsl(var(--muted))] text-[10px] text-[hsl(var(--muted-foreground))] font-mono">
            <FileText className="w-2.5 h-2.5" />
            app.careerscript.xyz
          </div>
        </div>
      </div>

      {/* Tab bar */}
      <div className="flex overflow-x-auto border-b border-[hsl(var(--border))] bg-[hsl(var(--card))] px-2 sm:px-4 scrollbar-none">
        {tabs.map((tab) => {
          const Icon = tab.icon
          const isActive = active === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => setActive(tab.id)}
              className={`relative flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-4 py-2.5 text-[10px] sm:text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                isActive ? 'text-[hsl(var(--foreground))]' : 'text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]'
              }`}
            >
              <Icon className="w-3 h-3" />
              <span className="hidden xs:inline">{tab.label}</span>
              <span className="xs:hidden">{tab.label.split(' ')[0]}</span>
              {isActive && (
                <motion.div
                  layoutId="tab-indicator"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-[hsl(var(--primary))]"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          )
        })}
      </div>

      {/* Content */}
      <div className="min-h-[280px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            {(() => { const Panel = panels[active]; return <Panel /> })()}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
