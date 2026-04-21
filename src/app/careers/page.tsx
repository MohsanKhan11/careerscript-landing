'use client'

import { ArrowRight, MapPin, Clock, Briefcase } from 'lucide-react'
import { FadeIn, StaggerContainer, StaggerItem, AnimatedGradientText } from '../../components/motion'
import { SpotlightCard } from '../../components/spotlight-card'

const openings = [
  { title: 'Senior Full-Stack Engineer', team: 'Engineering', location: 'Remote (US)', type: 'Full-time', posted: 'Apr 2026' },
  { title: 'ML Engineer, NLP', team: 'AI', location: 'San Francisco, CA', type: 'Full-time', posted: 'Apr 2026' },
  { title: 'Product Designer', team: 'Design', location: 'Remote (US)', type: 'Full-time', posted: 'Mar 2026' },
  { title: 'Developer Advocate', team: 'Growth', location: 'Remote', type: 'Full-time', posted: 'Mar 2026' },
  { title: 'Data Engineer', team: 'Engineering', location: 'San Francisco, CA', type: 'Full-time', posted: 'Mar 2026' },
  { title: 'Content Marketing Manager', team: 'Marketing', location: 'Remote (US)', type: 'Full-time', posted: 'Feb 2026' },
]

const perks = [
  'Competitive salary and equity',
  'Full health, dental, and vision',
  'Unlimited PTO',
  'Remote-first culture',
  '$2,500 annual learning budget',
  'Latest hardware of your choice',
  'Annual team offsites',
  '401(k) matching',
]

export default function CareersPage() {
  return (
    <div className="pt-14 min-h-screen">
      {/* Hero */}
      <section className="pt-20 pb-16 px-6">
        <div className="mx-auto max-w-3xl text-center">
          <FadeIn>
            <span className="section-label">Careers</span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
              Help millions find <AnimatedGradientText>better careers.</AnimatedGradientText>
            </h1>
            <p className="section-desc max-w-lg mx-auto">
              We are a small, fast-moving team building the most comprehensive AI career platform. If you care about making job search less painful, we want to hear from you.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Perks */}
      <section className="py-12 px-6 border-t border-[hsl(var(--border))]">
        <div className="mx-auto max-w-3xl">
          <FadeIn>
            <h2 className="text-xl font-bold text-center mb-8">Why CareerScript</h2>
          </FadeIn>
          <FadeIn delay={0.05}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {perks.map((p) => (
                <div key={p} className="rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-4 text-center">
                  <div className="text-[12px] font-medium">{p}</div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Openings */}
      <section className="py-16 px-6 border-t border-[hsl(var(--border))]">
        <div className="mx-auto max-w-3xl">
          <FadeIn>
            <h2 className="text-xl font-bold text-center mb-3">Open positions</h2>
            <p className="section-desc text-center mb-10">{openings.length} roles across engineering, AI, design, and marketing</p>
          </FadeIn>
          <StaggerContainer className="space-y-3" staggerDelay={0.04}>
            {openings.map((job) => (
              <StaggerItem key={job.title}>
                <SpotlightCard>
                  <a href="/contact" className="flex items-center gap-4 p-5 group">
                    <div className="flex-1 min-w-0">
                      <div className="text-[14px] font-semibold group-hover:text-[hsl(var(--primary))] transition-colors">{job.title}</div>
                      <div className="flex flex-wrap items-center gap-3 mt-1.5 text-[11px] text-[hsl(var(--muted-foreground))]">
                        <span className="flex items-center gap-1"><Briefcase className="w-3 h-3" />{job.team}</span>
                        <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{job.location}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{job.type}</span>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[hsl(var(--muted-foreground))] group-hover:text-[hsl(var(--primary))] group-hover:translate-x-0.5 transition-all shrink-0" />
                  </a>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6 border-t border-[hsl(var(--border))]">
        <div className="mx-auto max-w-xl text-center">
          <FadeIn>
            <h2 className="text-xl font-bold mb-3">Don&apos;t see your role?</h2>
            <p className="section-desc mb-6">We are always looking for exceptional people. Send us your resume and tell us what you would build.</p>
            <a href="/contact" className="btn-primary">
              Send open application <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </FadeIn>
        </div>
      </section>
    </div>
  )
}
