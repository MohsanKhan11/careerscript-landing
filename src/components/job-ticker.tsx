'use client'

import { Building2 } from 'lucide-react'

const jobs = [
  { company: 'Google', role: 'Senior Software Engineer', time: '2m ago', location: 'Mountain View, CA', match: 96 },
  { company: 'Meta', role: 'Staff ML Engineer', time: '5m ago', location: 'Remote', match: 93 },
  { company: 'Stripe', role: 'Engineering Manager', time: '8m ago', location: 'San Francisco, CA', match: 91 },
  { company: 'Netflix', role: 'Senior Backend Engineer', time: '12m ago', location: 'Los Gatos, CA', match: 89 },
  { company: 'Apple', role: 'iOS Developer', time: '15m ago', location: 'Cupertino, CA', match: 94 },
  { company: 'Amazon', role: 'Principal Engineer', time: '18m ago', location: 'Seattle, WA', match: 88 },
  { company: 'Airbnb', role: 'Full-Stack Engineer', time: '22m ago', location: 'San Francisco, CA', match: 92 },
  { company: 'Spotify', role: 'Data Engineer', time: '25m ago', location: 'Remote (US)', match: 87 },
  { company: 'Shopify', role: 'Senior Frontend Dev', time: '28m ago', location: 'Remote', match: 90 },
  { company: 'Figma', role: 'Product Designer', time: '32m ago', location: 'San Francisco, CA', match: 95 },
  { company: 'Vercel', role: 'Staff Engineer', time: '35m ago', location: 'Remote', match: 93 },
  { company: 'Linear', role: 'Senior Engineer', time: '38m ago', location: 'Remote', match: 91 },
  { company: 'Notion', role: 'Backend Engineer', time: '40m ago', location: 'San Francisco, CA', match: 88 },
  { company: 'Datadog', role: 'SRE Lead', time: '42m ago', location: 'New York, NY', match: 86 },
]

const initials: Record<string, string> = {
  Google: 'G', Meta: 'M', Stripe: 'S', Netflix: 'N', Apple: 'A',
  Amazon: 'AM', Airbnb: 'AB', Spotify: 'SP', Shopify: 'SH',
  Figma: 'FI', Vercel: 'V', Linear: 'LI', Notion: 'NO', Datadog: 'DD',
}

const colors: Record<string, string> = {
  Google: 'bg-blue-500', Meta: 'bg-blue-600', Stripe: 'bg-violet-500',
  Netflix: 'bg-red-500', Apple: 'bg-gray-500', Amazon: 'bg-orange-500',
  Airbnb: 'bg-rose-500', Spotify: 'bg-green-500', Shopify: 'bg-emerald-500',
  Figma: 'bg-purple-500', Vercel: 'bg-gray-800', Linear: 'bg-indigo-500',
  Notion: 'bg-gray-700', Datadog: 'bg-violet-600',
}

function JobCard({ job }: { job: typeof jobs[0] }) {
  return (
    <div className="flex items-center gap-3 px-4 py-2.5 rounded-lg bg-[hsl(var(--card))] border border-[hsl(var(--border))] whitespace-nowrap shrink-0 min-w-[320px]">
      <div className={`w-8 h-8 rounded-lg ${colors[job.company] || 'bg-gray-500'} flex items-center justify-center text-[9px] font-bold text-white shrink-0`}>
        {initials[job.company] || job.company.slice(0, 2)}
      </div>
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-[12px] font-semibold truncate">{job.role}</span>
        </div>
        <div className="flex items-center gap-2 text-[10px] text-[hsl(var(--muted-foreground))]">
          <span className="font-medium">{job.company}</span>
          <span>·</span>
          <span>{job.location}</span>
          <span>·</span>
          <span>{job.time}</span>
        </div>
      </div>
      <span className="text-[9px] font-bold text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded ml-auto shrink-0">
        {job.match}%
      </span>
    </div>
  )
}

export function JobTicker() {
  const doubled = [...jobs, ...jobs]

  return (
    <div className="relative overflow-hidden">
      <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-[hsl(var(--background))] to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-[hsl(var(--background))] to-transparent z-10" />

      <div className="flex gap-3 animate-scroll-left mb-3">
        {doubled.map((job, i) => (
          <JobCard key={`a-${i}`} job={job} />
        ))}
      </div>
      <div className="flex gap-3 animate-scroll-right">
        {[...doubled].reverse().map((job, i) => (
          <JobCard key={`b-${i}`} job={job} />
        ))}
      </div>
    </div>
  )
}
