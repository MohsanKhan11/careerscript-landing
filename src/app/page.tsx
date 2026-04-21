'use client'

import {
  ArrowRight, FileText, Sparkles, Target, Zap, Shield,
  Briefcase, Users, Check, Star, BarChart3, Search,
  MessageSquare, TrendingUp, Lock, Globe, Cpu,
  Upload, Download, ListChecks, Award, Rocket,
  ChevronRight, BookOpen, Brain, Layers
} from 'lucide-react'
import { ThemeToggle } from '../components/theme-toggle'
import { FadeIn, StaggerContainer, StaggerItem, AnimatedCounter, AnimatedGradientText, motion } from '../components/motion'
import { SpotlightCard } from '../components/spotlight-card'
import { PlatformPreview } from '../components/platform-preview'
import { JobTicker } from '../components/job-ticker'
import { JobSearch } from '../components/job-search'
import { FAQ } from '../components/faq'

export default function HomePage() {
  return (
    <div className="min-h-screen">

      {/* Nav */}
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
              { label: 'AI Resume', href: '#resume-ai' },
              { label: 'Job Board', href: '#jobs' },
              { label: 'Interview AI', href: '#interview' },
              { label: 'Pricing', href: '#pricing' },
            ].map((item) => (
              <a key={item.label} href={item.href} className="px-3 py-1.5 text-[13px] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors rounded-md hover:bg-[hsl(var(--muted))]/50">
                {item.label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a href="#" className="hidden sm:inline-flex px-3 py-1.5 text-[13px] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors">
              Sign in
            </a>
            <a href="#" className="btn-primary !text-[13px] !px-4 !py-2">
              Get started free
            </a>
          </div>
        </div>
      </motion.nav>

      {/* Hero */}
      <section className="pt-28 pb-6 px-6">
        <div className="mx-auto max-w-3xl text-center">
          <FadeIn delay={0.1}>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-3 py-1">
              <Rocket className="w-3 h-3 text-[hsl(var(--primary))]" />
              <span className="text-[11px] text-[hsl(var(--muted-foreground))]">
                AI-powered career platform for job seekers
              </span>
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <h1 className="text-4xl sm:text-5xl md:text-[3.5rem] font-extrabold tracking-tight leading-[1.08] mb-4">
              Stop hunting for jobs.{' '}
              <br className="hidden sm:block" />
              <AnimatedGradientText>Let AI find them for you.</AnimatedGradientText>
            </h1>
          </FadeIn>

          <FadeIn delay={0.25}>
            <p className="text-[15px] text-[hsl(var(--muted-foreground))] leading-relaxed max-w-lg mx-auto mb-7">
              AI-matched jobs, ATS-optimized resumes, application tracking, and mock interviews. Everything you need to land your next role, in one platform.
            </p>
          </FadeIn>

          <FadeIn delay={0.35}>
            <div className="flex flex-wrap items-center justify-center gap-3 mb-5">
              <a href="#" className="btn-primary group !px-7 !py-3">
                Try for free
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a href="#platform" className="btn-secondary !px-7 !py-3">
                See the platform
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={0.4}>
            <div className="flex items-center justify-center gap-4 flex-wrap text-[11px] text-[hsl(var(--muted-foreground))]">
              <span className="flex items-center gap-1"><Check className="h-3 w-3 text-emerald-500" /> Free forever plan</span>
              <span className="flex items-center gap-1"><Check className="h-3 w-3 text-emerald-500" /> No credit card</span>
              <span className="flex items-center gap-1"><Check className="h-3 w-3 text-emerald-500" /> 500K+ jobs indexed</span>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Stats */}
      <section className="py-10 px-6">
        <div className="mx-auto max-w-4xl">
          <FadeIn>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { value: 500, suffix: 'K+', label: 'Jobs indexed', icon: Briefcase },
                { value: 25, suffix: 'K+', label: 'Active users', icon: Users },
                { value: 95, suffix: '%', label: 'ATS pass rate', icon: Target },
                { value: 3, suffix: 'x', label: 'More interviews', icon: TrendingUp },
              ].map((s) => (
                <div key={s.label} className="rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-4 text-center">
                  <s.icon className="w-4 h-4 text-[hsl(var(--primary))] mx-auto mb-2 opacity-60" />
                  <div className="text-2xl font-extrabold gradient-text mb-0.5">
                    <AnimatedCounter value={s.value} suffix={s.suffix} />
                  </div>
                  <div className="text-[10px] font-medium text-[hsl(var(--muted-foreground))] uppercase tracking-wider">{s.label}</div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Live Job Feed */}
      <section className="py-8 px-6">
        <div className="mx-auto max-w-6xl">
          <FadeIn>
            <div className="flex items-center justify-between mb-4 px-2">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[12px] font-semibold text-[hsl(var(--muted-foreground))]">Live jobs from top companies</span>
              </div>
              <span className="text-[11px] text-[hsl(var(--primary))]">Updated in real-time</span>
            </div>
            <JobTicker />
          </FadeIn>
        </div>
      </section>

      {/* Platform Preview */}
      <section id="platform" className="py-16 px-6">
        <div className="mx-auto max-w-5xl">
          <div className="text-center max-w-xl mx-auto mb-10">
            <FadeIn><span className="section-label">The Platform</span></FadeIn>
            <FadeIn delay={0.05}>
              <h2 className="section-heading mb-3">
                Your entire job search, <span className="gradient-text">one dashboard.</span>
              </h2>
            </FadeIn>
            <FadeIn delay={0.1}>
              <p className="section-desc">Build resumes, discover matched jobs, track applications, and practice interviews. All connected, all AI-powered.</p>
            </FadeIn>
          </div>
          <FadeIn delay={0.15}>
            <PlatformPreview />
          </FadeIn>
        </div>
      </section>

      {/* Benefit Marquee */}
      <section className="border-y border-[hsl(var(--border))] py-4 overflow-hidden">
        <div className="flex gap-6 animate-marquee whitespace-nowrap">
          {[...Array(2)].map((_, set) => (
            <div key={set} className="flex gap-6 shrink-0">
              {['AI Job Matching', 'ATS Resume Builder', '1-Click Apply', 'Application Tracker', 'AI Mock Interviews', 'Career Analytics', 'Insider Referrals', 'Salary Insights', 'Cover Letter AI', 'Skill Gap Analysis', 'Job Alerts', 'Resume Scoring'].map((item) => (
                <span key={`${set}-${item}`} className="flex items-center gap-2 text-[12px] font-medium text-[hsl(var(--muted-foreground))] opacity-60">
                  <span className="w-1 h-1 rounded-full bg-[hsl(var(--primary))]" />
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Features - AI Resume */}
      <section id="resume-ai" className="py-24 px-6">
        <div className="mx-auto max-w-5xl">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <FadeIn>
                <span className="section-label">AI Resume Builder</span>
                <h2 className="section-heading mb-4">
                  Resumes that pass <span className="gradient-text">ATS filters</span> and impress humans.
                </h2>
                <p className="section-desc mb-6">
                  Upload your existing resume or build from scratch. Our AI rewrites every bullet using the STAR methodology, optimizes keywords for ATS systems, and scores your resume against real job descriptions.
                </p>
                <div className="space-y-3 mb-6">
                  {[
                    'STAR methodology narrative generation',
                    'Job-specific keyword optimization',
                    'Real-time ATS scoring (0-100)',
                    'Multiple export formats (PDF, DOCX, Web)',
                    'Tone control: Professional, Bold, Executive',
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2.5 text-[13px] text-[hsl(var(--muted-foreground))]">
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />{item}
                    </div>
                  ))}
                </div>
                <a href="#" className="btn-primary !text-[13px]">
                  Build your resume <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </FadeIn>
            </div>
            <FadeIn delay={0.1} direction="left">
              <div className="rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5">
                <div className="flex items-center gap-2 mb-4">
                  <div className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <span className="text-[10px] font-semibold text-emerald-500 uppercase tracking-wider">AI Enhanced</span>
                  <span className="ml-auto text-[9px] font-bold bg-emerald-500/10 text-emerald-500 px-2 py-0.5 rounded-full">ATS 96/100</span>
                </div>
                <div className="space-y-2.5">
                  {[
                    'Led cross-functional team of 8 engineers, delivering microservices migration reducing deployment time by 74%',
                    'Architected Redis caching layer, cutting API latency from 800ms to 120ms across 50K+ daily requests',
                    'Designed RESTful payment APIs handling $2.3M monthly transactions with 99.99% uptime',
                  ].map((b, i) => (
                    <div key={i} className="flex items-start gap-2 text-[12px] text-[hsl(var(--foreground))] opacity-75 leading-relaxed">
                      <Check className="h-3 w-3 text-emerald-500 mt-0.5 shrink-0" />{b}
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-3 border-t border-[hsl(var(--border))] flex items-center gap-2">
                  <div className="h-1 flex-1 rounded-full bg-[hsl(var(--muted))] overflow-hidden">
                    <div className="h-full w-[96%] rounded-full bg-emerald-500" />
                  </div>
                  <span className="text-[9px] font-mono text-emerald-500">96/100</span>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Features - Job Board */}
      <section id="jobs" className="py-24 px-6 border-t border-[hsl(var(--border))]">
        <div className="mx-auto max-w-5xl">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <FadeIn direction="right" className="order-2 lg:order-1">
              <div className="rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-4 space-y-2">
                {[
                  { company: 'Stripe', role: 'Senior Software Engineer', match: 96, salary: '$185K-$250K', loc: 'San Francisco' },
                  { company: 'Vercel', role: 'Staff Frontend Engineer', match: 93, salary: '$200K-$280K', loc: 'Remote' },
                  { company: 'Linear', role: 'Engineering Manager', match: 91, salary: '$220K-$300K', loc: 'Remote (US)' },
                ].map((job, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-[hsl(var(--background))] border border-[hsl(var(--border))]">
                    <div className="w-8 h-8 rounded-lg bg-[hsl(var(--muted))] flex items-center justify-center text-[9px] font-bold text-[hsl(var(--muted-foreground))] shrink-0">
                      {job.company.slice(0, 2).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[12px] font-semibold truncate">{job.role}</div>
                      <div className="text-[10px] text-[hsl(var(--muted-foreground))]">{job.company} · {job.loc} · {job.salary}</div>
                    </div>
                    <span className="text-[9px] font-bold text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded shrink-0">{job.match}%</span>
                  </div>
                ))}
                <div className="text-center pt-2">
                  <span className="text-[10px] text-[hsl(var(--primary))]">+47 more matches today</span>
                </div>
              </div>
            </FadeIn>
            <div className="order-1 lg:order-2">
              <FadeIn>
                <span className="section-label">AI Job Board</span>
                <h2 className="section-heading mb-4">
                  Jobs matched to you, <span className="gradient-text">not the other way around.</span>
                </h2>
                <p className="section-desc mb-6">
                  Stop scrolling through irrelevant listings. Our AI analyzes your skills, experience, and career goals against 500K+ jobs and delivers ranked matches with compatibility scores.
                </p>
                <div className="space-y-3 mb-6">
                  {[
                    '500K+ jobs from 50,000+ companies',
                    'AI match scoring based on your profile',
                    'Real-time alerts for new matches',
                    'Salary transparency and range data',
                    'One-click apply with tailored resume',
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2.5 text-[13px] text-[hsl(var(--muted-foreground))]">
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />{item}
                    </div>
                  ))}
                </div>
                <a href="#" className="btn-primary !text-[13px]">
                  Explore jobs <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Features - Interview AI */}
      <section id="interview" className="py-24 px-6 border-t border-[hsl(var(--border))]">
        <div className="mx-auto max-w-5xl">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <FadeIn>
                <span className="section-label">AI Interview Coach</span>
                <h2 className="section-heading mb-4">
                  Practice with AI. <span className="gradient-text">Ace the real thing.</span>
                </h2>
                <p className="section-desc mb-6">
                  Simulate real behavioral, technical, and case interviews tailored to the exact role and company. Get scored feedback, improved answer suggestions, and confidence metrics.
                </p>
                <div className="space-y-3 mb-6">
                  {[
                    'Company-specific question banks',
                    'Real-time STAR feedback scoring',
                    'Behavioral, technical, and case rounds',
                    'Answer improvement suggestions',
                    'Confidence tracking over sessions',
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2.5 text-[13px] text-[hsl(var(--muted-foreground))]">
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />{item}
                    </div>
                  ))}
                </div>
                <a href="#" className="btn-primary !text-[13px]">
                  Start practicing <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </FadeIn>
            </div>
            <FadeIn delay={0.1} direction="left">
              <div className="rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5 space-y-3">
                <div className="flex items-center gap-2 mb-1">
                  <Brain className="w-3.5 h-3.5 text-[hsl(var(--primary))]" />
                  <span className="text-[10px] font-semibold text-[hsl(var(--muted-foreground))] uppercase tracking-wider">Mock Interview: Senior SWE at Stripe</span>
                </div>
                {[
                  { role: 'ai', text: 'Tell me about a time you had to make a difficult technical decision under pressure.' },
                  { role: 'user', text: 'At my previous company, we were migrating from a monolith to microservices...' },
                  { role: 'ai', text: 'Score: 7/10. Strong start. To improve: quantify the impact, name the stakeholders, describe the trade-offs.' },
                ].map((m, i) => (
                  <div key={i} className={`flex gap-2 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 text-[8px] font-bold ${
                      m.role === 'ai' ? 'bg-[hsl(var(--primary))]/15 text-[hsl(var(--primary))]' : 'bg-[hsl(var(--muted))] text-[hsl(var(--muted-foreground))]'
                    }`}>
                      {m.role === 'ai' ? 'AI' : 'U'}
                    </div>
                    <div className={`rounded-xl px-3 py-2 text-[11px] leading-relaxed max-w-[80%] ${
                      m.role === 'ai' ? 'bg-[hsl(var(--background))] border border-[hsl(var(--border))]' : 'bg-[hsl(var(--primary))]/10'
                    } text-[hsl(var(--foreground))] opacity-75`}>
                      {m.text}
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* More Features Grid */}
      <section className="py-24 px-6 border-t border-[hsl(var(--border))]">
        <div className="mx-auto max-w-5xl">
          <div className="text-center max-w-xl mx-auto mb-14">
            <FadeIn><span className="section-label">And more</span></FadeIn>
            <FadeIn delay={0.05}>
              <h2 className="section-heading mb-4">
                Every tool for your <span className="gradient-text">job search.</span>
              </h2>
            </FadeIn>
          </div>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3" staggerDelay={0.04}>
            {[
              { icon: ListChecks, title: 'Application Tracker', desc: 'Visual pipeline from Applied to Offer. Follow-up reminders, notes, and full search analytics.' },
              { icon: TrendingUp, title: 'Career Analytics', desc: 'Response rates, interview conversions, application velocity. Data to optimize your strategy.' },
              { icon: FileText, title: 'Cover Letter AI', desc: 'Auto-generated cover letters tailored to each job description. Edit, customize, and export.' },
              { icon: BarChart3, title: 'Salary Intelligence', desc: 'Real salary data for any role, company, and location. Know your worth before you negotiate.' },
              { icon: Layers, title: 'Skill Gap Analysis', desc: 'See exactly which skills you are missing for your target roles and get learning recommendations.' },
              { icon: Zap, title: 'One-Click Apply', desc: 'Apply to matched jobs instantly with your optimized resume. Autofill applications across platforms.' },
            ].map((f) => (
              <StaggerItem key={f.title}>
                <SpotlightCard className="h-full">
                  <div className="p-5">
                    <div className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[hsl(var(--primary))]/10 mb-3">
                      <f.icon className="h-3.5 w-3.5 text-[hsl(var(--primary))]" />
                    </div>
                    <h3 className="text-[14px] font-semibold mb-1 tracking-tight">{f.title}</h3>
                    <p className="text-[12px] text-[hsl(var(--muted-foreground))] leading-relaxed">{f.desc}</p>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Expert Endorsement */}
      <section className="py-16 px-6 border-t border-[hsl(var(--border))]">
        <div className="mx-auto max-w-3xl">
          <FadeIn>
            <div className="rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-8 text-center">
              <div className="w-12 h-12 rounded-full bg-[hsl(var(--primary))]/10 flex items-center justify-center mx-auto mb-4">
                <Award className="w-5 h-5 text-[hsl(var(--primary))]" />
              </div>
              <p className="text-[16px] text-[hsl(var(--foreground))] leading-relaxed mb-5 italic max-w-lg mx-auto">
                &ldquo;Most job seekers still rely on decades-old tools. Platforms like CareerScript modernize the entire search and get candidates to interviews faster. This is where hiring is headed.&rdquo;
              </p>
              <div className="text-[13px] font-semibold">James Rodriguez</div>
              <div className="text-[11px] text-[hsl(var(--muted-foreground))]">VP of Talent Acquisition, Fortune 500 Tech Company</div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 border-t border-[hsl(var(--border))]">
        <div className="mx-auto max-w-5xl">
          <div className="text-center max-w-xl mx-auto mb-14">
            <FadeIn><span className="section-label">Success stories</span></FadeIn>
            <FadeIn delay={0.05}>
              <h2 className="section-heading">
                <AnimatedGradientText>25,000+</AnimatedGradientText> professionals trust CareerScript.
              </h2>
            </FadeIn>
          </div>

          <StaggerContainer className="grid md:grid-cols-3 gap-3" staggerDelay={0.06}>
            {[
              {
                quote: 'The AI job matching found roles I never would have searched for. The resume optimizer got me past ATS filters I had been failing for months. 3 interviews in one week.',
                name: 'Sarah Chen',
                role: 'Senior Software Engineer',
                result: 'Hired at Stripe',
              },
              {
                quote: 'Interview prep AI asked questions specific to the PM role I applied for, then coached my answers. I walked into my final round genuinely prepared for the first time.',
                name: 'Marcus Johnson',
                role: 'Product Manager',
                result: 'Career change from Finance',
              },
              {
                quote: 'As a new grad, the application tracker alone saved me hours. Seeing which resume versions performed best helped me iterate fast. Accepted an offer in 3 weeks.',
                name: 'Priya Patel',
                role: 'Full-Stack Developer',
                result: 'First role at a Series B',
              },
            ].map(({ quote, name, role, result }) => (
              <StaggerItem key={name}>
                <SpotlightCard className="h-full">
                  <div className="p-5 flex flex-col h-full">
                    <div className="flex gap-0.5 mb-3">
                      {[...Array(5)].map((_, j) => (
                        <Star key={j} className="h-3 w-3 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <p className="text-[12px] text-[hsl(var(--muted-foreground))] leading-relaxed mb-4 flex-1">
                      &ldquo;{quote}&rdquo;
                    </p>
                    <div className="pt-3 border-t border-[hsl(var(--border))]">
                      <div className="text-[12px] font-semibold">{name}</div>
                      <div className="text-[10px] text-[hsl(var(--muted-foreground))]">{role}</div>
                      <div className="text-[10px] text-emerald-500 font-medium mt-0.5">{result}</div>
                    </div>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-6 border-t border-[hsl(var(--border))]">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-14">
            <FadeIn><span className="section-label">Pricing</span></FadeIn>
            <FadeIn delay={0.05}>
              <h2 className="section-heading mb-4">
                Start free. <span className="gradient-text">Upgrade anytime.</span>
              </h2>
            </FadeIn>
          </div>

          <StaggerContainer className="grid md:grid-cols-3 gap-3" staggerDelay={0.06}>
            {[
              {
                name: 'Free', price: '$0', period: 'forever', desc: 'Explore the platform.',
                features: ['1 active resume', 'Basic AI enhancement', '10 job matches/day', '5 tracked applications', 'PDF export'],
                cta: 'Get started', featured: false,
              },
              {
                name: 'Pro', price: '$19', period: '/month', desc: 'For serious job seekers.',
                features: ['Unlimited resumes', 'Advanced STAR narratives', 'Full ATS optimization', 'Unlimited job matches', 'Unlimited tracking', 'AI interview coach', 'Cover letter AI', 'Career analytics', 'Priority support'],
                cta: 'Start free trial', featured: true,
              },
              {
                name: 'Enterprise', price: 'Custom', period: '', desc: 'Teams and universities.',
                features: ['Everything in Pro', 'Team and cohort management', 'Custom AI models', 'API and webhook access', 'White-label options', 'SSO and compliance', 'Success manager', 'Custom integrations'],
                cta: 'Contact sales', featured: false,
              },
            ].map((plan) => (
              <StaggerItem key={plan.name}>
                <SpotlightCard className={`h-full ${plan.featured ? 'ring-1 ring-[hsl(var(--primary))]/20' : ''}`}>
                  <div className="p-5 flex flex-col h-full">
                    {plan.featured && (
                      <div className="inline-flex self-start items-center gap-1 rounded-full bg-[hsl(var(--primary))]/10 px-2 py-0.5 mb-3">
                        <Star className="h-2.5 w-2.5 fill-[hsl(var(--primary))] text-[hsl(var(--primary))]" />
                        <span className="text-[9px] font-bold text-[hsl(var(--primary))] uppercase tracking-wider">Most popular</span>
                      </div>
                    )}
                    <h3 className="text-[13px] font-semibold">{plan.name}</h3>
                    <div className="mt-1.5 mb-1">
                      <span className="text-2xl font-extrabold">{plan.price}</span>
                      {plan.period && <span className="text-[11px] text-[hsl(var(--muted-foreground))] ml-1">{plan.period}</span>}
                    </div>
                    <p className="text-[11px] text-[hsl(var(--muted-foreground))] mb-4">{plan.desc}</p>
                    <ul className="space-y-1.5 mb-5 flex-1">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-[11px] text-[hsl(var(--muted-foreground))]">
                          <Check className="h-3 w-3 text-[hsl(var(--primary))] shrink-0" />{f}
                        </li>
                      ))}
                    </ul>
                    <a href="#" className={`${plan.featured ? 'btn-primary' : 'btn-secondary'} !text-[12px]`}>
                      {plan.cta} <ArrowRight className="h-3 w-3" />
                    </a>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 px-6 border-t border-[hsl(var(--border))]">
        <div className="mx-auto max-w-2xl">
          <div className="text-center mb-14">
            <FadeIn><span className="section-label">FAQ</span></FadeIn>
            <FadeIn delay={0.05}>
              <h2 className="section-heading mb-4">
                Frequently asked <span className="gradient-text">questions.</span>
              </h2>
            </FadeIn>
          </div>
          <FadeIn delay={0.1}><FAQ /></FadeIn>
        </div>
      </section>

      {/* Job Search Widget */}
      <section className="py-16 px-6 border-t border-[hsl(var(--border))]">
        <div className="mx-auto max-w-4xl">
          <FadeIn>
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold mb-2">Find your next role</h2>
              <p className="text-[13px] text-[hsl(var(--muted-foreground))]">Search 500K+ jobs from top companies worldwide</p>
            </div>
            <JobSearch />
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 border-t border-[hsl(var(--border))]">
        <div className="mx-auto max-w-xl text-center">
          <FadeIn>
            <h2 className="section-heading mb-4">
              Your next career move starts{' '}
              <span className="gradient-text">here.</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.05}>
            <p className="section-desc mb-8 max-w-md mx-auto">
              Join 25,000+ professionals using CareerScript to find better jobs, build better resumes, and prepare for better interviews.
            </p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <a href="#" className="btn-primary group !px-7 !py-3.5 !text-[15px]">
              Get started for free
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </FadeIn>
          <FadeIn delay={0.15}>
            <div className="flex items-center justify-center gap-4 flex-wrap mt-5 text-[11px] text-[hsl(var(--muted-foreground))]">
              <span className="flex items-center gap-1"><Lock className="h-3 w-3" /> SOC 2</span>
              <span className="flex items-center gap-1"><Shield className="h-3 w-3" /> GDPR</span>
              <span className="flex items-center gap-1"><Globe className="h-3 w-3" /> 99.9% uptime</span>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[hsl(var(--border))] py-12 px-6">
        <div className="mx-auto max-w-5xl">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-10">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-3">
                <div className="flex h-6 w-6 items-center justify-center rounded-md bg-[hsl(var(--primary))]">
                  <FileText className="h-3 w-3 text-white" />
                </div>
                <span className="text-[13px] font-semibold">CareerScript</span>
              </div>
              <p className="text-[10px] text-[hsl(var(--muted-foreground))] leading-relaxed">
                AI-powered career intelligence platform.
              </p>
            </div>
            {[
              { title: 'Platform', items: ['AI Resume Builder', 'Job Board', 'Application Tracker', 'Interview Coach', 'Career Analytics', 'Cover Letter AI'] },
              { title: 'Resources', items: ['Blog', 'Career Guides', 'Resume Templates', 'Interview Tips', 'Salary Data', 'Success Stories'] },
              { title: 'Company', items: ['About', 'Careers', 'Press', 'Partners', 'Contact'] },
              { title: 'Legal', items: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Security', 'GDPR'] },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="text-[10px] font-semibold uppercase tracking-wider mb-3">{col.title}</h4>
                <div className="space-y-1.5">
                  {col.items.map((item) => (
                    <a key={item} href="#" className="block text-[11px] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors">{item}</a>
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
    </div>
  )
}
