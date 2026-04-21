'use client'

import { ArrowRight, Target, Heart, Globe, Zap, Users, TrendingUp } from 'lucide-react'
import { FadeIn, StaggerContainer, StaggerItem, AnimatedGradientText } from '../../components/motion'
import { SpotlightCard } from '../../components/spotlight-card'

const team = [
  { name: 'Alex Chen', role: 'CEO and Co-Founder', bio: 'Former engineering lead at LinkedIn. 10+ years building talent platforms.' },
  { name: 'Sarah Martinez', role: 'CTO and Co-Founder', bio: 'Ex-Google AI researcher. PhD in NLP from Stanford. Leads our AI team.' },
  { name: 'James Park', role: 'VP of Product', bio: 'Previously PM at Notion and Figma. Obsessed with user experience.' },
  { name: 'Priya Sharma', role: 'Head of AI', bio: 'Former OpenAI research engineer. Specializes in LLM applications.' },
  { name: 'Marcus Johnson', role: 'Head of Growth', bio: 'Grew two YC startups from zero to Series B. Data-driven marketing.' },
  { name: 'Lisa Wang', role: 'Head of Design', bio: 'Previously design lead at Stripe. Believes in invisible design.' },
]

const values = [
  { icon: Target, title: 'Mission-driven', desc: 'Every feature we build starts with one question: does this help someone get hired faster?' },
  { icon: Heart, title: 'User-obsessed', desc: 'We talk to job seekers daily. Their frustrations shape our roadmap.' },
  { icon: Globe, title: 'Accessible by default', desc: 'Career tools should not be a luxury. Our free tier is genuinely useful.' },
  { icon: Zap, title: 'Ship fast, learn faster', desc: 'We deploy multiple times a day and iterate based on real usage data.' },
]

export default function AboutPage() {
  return (
    <div className="pt-14 min-h-screen">
      {/* Hero */}
      <section className="pt-20 pb-16 px-6">
        <div className="mx-auto max-w-3xl text-center">
          <FadeIn>
            <span className="section-label">About CareerScript</span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
              We are building the future of <AnimatedGradientText>career intelligence.</AnimatedGradientText>
            </h1>
            <p className="section-desc max-w-lg mx-auto">
              Job searching is broken. It is slow, repetitive, and demoralizing. We believe AI can fix every step, from resume writing to interview preparation. That is why we built CareerScript.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 px-6 border-t border-[hsl(var(--border))]">
        <div className="mx-auto max-w-4xl">
          <FadeIn>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { stat: '25K+', label: 'Active users' },
                { stat: '500K+', label: 'Jobs indexed' },
                { stat: '95%', label: 'ATS pass rate' },
                { stat: '2024', label: 'Founded' },
              ].map((s) => (
                <div key={s.label} className="text-center p-4">
                  <div className="text-2xl font-extrabold gradient-text mb-1">{s.stat}</div>
                  <div className="text-[11px] text-[hsl(var(--muted-foreground))] uppercase tracking-wider">{s.label}</div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 px-6 border-t border-[hsl(var(--border))]">
        <div className="mx-auto max-w-3xl">
          <div className="grid md:grid-cols-2 gap-10">
            <FadeIn>
              <h2 className="text-xl font-bold mb-4">Our mission</h2>
              <p className="text-[13px] text-[hsl(var(--muted-foreground))] leading-relaxed mb-4">
                The average job seeker spends 11 hours per week on applications, often with no response. Meanwhile, 75% of resumes are rejected by automated systems before a human ever reads them.
              </p>
              <p className="text-[13px] text-[hsl(var(--muted-foreground))] leading-relaxed">
                We started CareerScript to change that. By combining AI-powered resume optimization, intelligent job matching, and interview preparation into a single platform, we help people present their best selves and find roles they are genuinely qualified for.
              </p>
            </FadeIn>
            <FadeIn delay={0.1}>
              <h2 className="text-xl font-bold mb-4">Our vision</h2>
              <p className="text-[13px] text-[hsl(var(--muted-foreground))] leading-relaxed mb-4">
                We envision a world where finding meaningful work does not require months of tedious effort. Where every professional has access to the same quality of career guidance that today is reserved for people who can afford $500/hour career coaches.
              </p>
              <p className="text-[13px] text-[hsl(var(--muted-foreground))] leading-relaxed">
                We are building the most comprehensive AI career platform, one that understands your unique story and connects you with the right opportunities.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 px-6 border-t border-[hsl(var(--border))]">
        <div className="mx-auto max-w-4xl">
          <FadeIn>
            <h2 className="text-xl font-bold text-center mb-10">Our values</h2>
          </FadeIn>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-3" staggerDelay={0.05}>
            {values.map((v) => (
              <StaggerItem key={v.title}>
                <SpotlightCard className="h-full">
                  <div className="p-5 flex gap-4">
                    <div className="w-9 h-9 rounded-lg bg-[hsl(var(--primary))]/10 flex items-center justify-center shrink-0">
                      <v.icon className="w-4 h-4 text-[hsl(var(--primary))]" />
                    </div>
                    <div>
                      <h3 className="text-[14px] font-semibold mb-1">{v.title}</h3>
                      <p className="text-[12px] text-[hsl(var(--muted-foreground))] leading-relaxed">{v.desc}</p>
                    </div>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 px-6 border-t border-[hsl(var(--border))]">
        <div className="mx-auto max-w-4xl">
          <FadeIn>
            <h2 className="text-xl font-bold text-center mb-3">The team</h2>
            <p className="section-desc text-center mb-10 max-w-md mx-auto">
              Engineers, designers, and career experts from Google, LinkedIn, Stripe, and OpenAI.
            </p>
          </FadeIn>
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3" staggerDelay={0.04}>
            {team.map((t) => (
              <StaggerItem key={t.name}>
                <SpotlightCard className="h-full">
                  <div className="p-5">
                    <div className="w-10 h-10 rounded-full bg-[hsl(var(--muted))] flex items-center justify-center text-[12px] font-bold text-[hsl(var(--muted-foreground))] mb-3">
                      {t.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <h3 className="text-[14px] font-semibold">{t.name}</h3>
                    <div className="text-[11px] text-[hsl(var(--primary))] font-medium mb-2">{t.role}</div>
                    <p className="text-[11px] text-[hsl(var(--muted-foreground))] leading-relaxed">{t.bio}</p>
                  </div>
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
            <h2 className="text-xl font-bold mb-3">Want to join us?</h2>
            <p className="section-desc mb-6">We are always looking for talented people who care about making career search better.</p>
            <a href="/careers" className="btn-primary">
              View open roles <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </FadeIn>
        </div>
      </section>
    </div>
  )
}
