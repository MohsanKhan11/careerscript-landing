'use client'

import { Search, MapPin, Briefcase, Building2, ChevronDown } from 'lucide-react'

function SelectField({ icon: Icon, placeholder, options }: { icon: React.ElementType; placeholder: string; options: string[] }) {
  return (
    <div className="relative flex-1 min-w-0 sm:min-w-[140px]">
      <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[hsl(var(--muted-foreground))]" />
      <select
        className="w-full appearance-none bg-[hsl(var(--card))] border border-[hsl(var(--border))] rounded-lg pl-9 pr-8 py-2.5 text-[12px] text-[hsl(var(--foreground))] focus:outline-none focus:ring-1 focus:ring-[hsl(var(--primary))] transition-colors"
        defaultValue=""
      >
        <option value="" disabled>{placeholder}</option>
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
      <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-[hsl(var(--muted-foreground))] pointer-events-none" />
    </div>
  )
}

export function JobSearch() {
  return (
    <div className="rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-wrap gap-2">
        <div className="relative sm:col-span-2 lg:flex-1 lg:min-w-[180px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[hsl(var(--muted-foreground))]" />
          <input
            type="text"
            placeholder="Job title, skills, or company"
            className="w-full bg-[hsl(var(--background))] border border-[hsl(var(--border))] rounded-lg pl-9 pr-4 py-2.5 text-[12px] text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))] focus:outline-none focus:ring-1 focus:ring-[hsl(var(--primary))] transition-colors"
          />
        </div>
        <SelectField icon={MapPin} placeholder="Location" options={['Remote', 'San Francisco', 'New York', 'Austin', 'Seattle', 'Los Angeles', 'Chicago', 'Boston', 'London', 'Berlin']} />
        <SelectField icon={Briefcase} placeholder="Experience" options={['Entry Level', 'Mid Level', 'Senior', 'Lead', 'Staff', 'Principal', 'Director', 'VP']} />
        <SelectField icon={Building2} placeholder="Work Type" options={['Full-time', 'Part-time', 'Contract', 'Freelance', 'Internship']} />
        <button className="btn-primary !px-6 !py-2.5 !text-[12px] shrink-0 sm:col-span-2 lg:col-span-1 w-full sm:w-auto">
          Search Jobs
        </button>
      </div>
    </div>
  )
}
