'use client'

import { Mail, MessageSquare, MapPin, Clock, ArrowRight } from 'lucide-react'
import { FadeIn, StaggerContainer, StaggerItem } from '../../components/motion'
import { SpotlightCard } from '../../components/spotlight-card'

export default function ContactPage() {
  return (
    <div className="pt-14 min-h-screen">
      <section className="pt-20 pb-16 px-6">
        <div className="mx-auto max-w-3xl text-center">
          <FadeIn>
            <span className="section-label">Contact</span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
              Get in touch
            </h1>
            <p className="section-desc max-w-md mx-auto">
              Questions, partnerships, enterprise inquiries, or just want to say hello. We are here to help.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="pb-20 px-6">
        <div className="mx-auto max-w-4xl grid lg:grid-cols-5 gap-10">
          {/* Contact Info */}
          <div className="lg:col-span-2">
            <FadeIn>
              <StaggerContainer className="space-y-4" staggerDelay={0.05}>
                {[
                  { icon: Mail, title: 'Email', detail: 'hello@careerscript.xyz', sub: 'We respond within 24 hours' },
                  { icon: MessageSquare, title: 'Live chat', detail: 'Available on the platform', sub: 'For Pro and Enterprise users' },
                  { icon: MapPin, title: 'Office', detail: 'San Francisco, CA', sub: 'By appointment only' },
                  { icon: Clock, title: 'Hours', detail: 'Mon to Fri, 9am to 6pm PST', sub: 'Excluding US holidays' },
                ].map((c) => (
                  <StaggerItem key={c.title}>
                    <div className="flex gap-3">
                      <div className="w-9 h-9 rounded-lg bg-[hsl(var(--primary))]/10 flex items-center justify-center shrink-0">
                        <c.icon className="w-4 h-4 text-[hsl(var(--primary))]" />
                      </div>
                      <div>
                        <div className="text-[13px] font-semibold">{c.title}</div>
                        <div className="text-[12px] text-[hsl(var(--foreground))]">{c.detail}</div>
                        <div className="text-[10px] text-[hsl(var(--muted-foreground))]">{c.sub}</div>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </FadeIn>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <FadeIn delay={0.1}>
              <SpotlightCard>
                <form className="p-6 space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-medium text-[hsl(var(--muted-foreground))] mb-1.5">First name</label>
                      <input type="text" placeholder="John" className="w-full rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-3 py-2.5 text-[13px] placeholder:text-[hsl(var(--muted-foreground))]/50 focus:outline-none focus:ring-1 focus:ring-[hsl(var(--primary))] transition-colors" />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-[hsl(var(--muted-foreground))] mb-1.5">Last name</label>
                      <input type="text" placeholder="Doe" className="w-full rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-3 py-2.5 text-[13px] placeholder:text-[hsl(var(--muted-foreground))]/50 focus:outline-none focus:ring-1 focus:ring-[hsl(var(--primary))] transition-colors" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-[hsl(var(--muted-foreground))] mb-1.5">Email</label>
                    <input type="email" placeholder="you@company.com" className="w-full rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-3 py-2.5 text-[13px] placeholder:text-[hsl(var(--muted-foreground))]/50 focus:outline-none focus:ring-1 focus:ring-[hsl(var(--primary))] transition-colors" />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-[hsl(var(--muted-foreground))] mb-1.5">Subject</label>
                    <select className="w-full rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-3 py-2.5 text-[13px] text-[hsl(var(--foreground))] focus:outline-none focus:ring-1 focus:ring-[hsl(var(--primary))] transition-colors" defaultValue="">
                      <option value="" disabled>Select a topic</option>
                      <option>General inquiry</option>
                      <option>Enterprise sales</option>
                      <option>Partnership</option>
                      <option>Press inquiry</option>
                      <option>Bug report</option>
                      <option>Feature request</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-[hsl(var(--muted-foreground))] mb-1.5">Message</label>
                    <textarea rows={4} placeholder="Tell us how we can help..." className="w-full rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-3 py-2.5 text-[13px] placeholder:text-[hsl(var(--muted-foreground))]/50 focus:outline-none focus:ring-1 focus:ring-[hsl(var(--primary))] transition-colors resize-none" />
                  </div>
                  <button type="submit" className="btn-primary !text-[13px] w-full">
                    Send message <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </form>
              </SpotlightCard>
            </FadeIn>
          </div>
        </div>
      </section>
    </div>
  )
}
