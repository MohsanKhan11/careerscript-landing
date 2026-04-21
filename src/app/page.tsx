'use client'

import {ArrowUpRight, Zap, Sparkles, Target, FileText, Cpu, ArrowRight, Code2, Briefcase, PenTool, Shield, BarChart3, Users} from 'lucide-react'
import {ThemeToggle} from '../components/theme-toggle'
import AdvancedCursor from '../components/advanced-cursor'

export default function HomePage() {

  return (
    <div className='min-h-screen bg-background text-foreground overflow-x-hidden'>
      <AdvancedCursor />

      <div className='mesh' />
      <div className='grid-lines' />
      <div className='noise' />

      {/* Navigation */}
      <nav className='fixed top-0 left-0 right-0 z-50 px-6 py-6'>
        <div className='max-w-7xl mx-auto flex items-center justify-between'>
          <a href='/' className='flex items-center gap-3 group' data-hover>
            <div className='w-10 h-10 rounded-xl bg-primary flex items-center justify-center pulse-ring'>
              <Code2 className='w-5 h-5 text-primary-foreground' />
            </div>
            <span className='text-xl font-bold tracking-tight'>
              CAREER<span className='text-primary'>SCRIPT</span>
            </span>
          </a>
          
          <div className='flex items-center gap-4'>
            <ThemeToggle />
            <a href='#' className='link-underline text-sm font-medium text-muted-foreground hover:text-foreground transition-colors' data-hover>
              Login
            </a>
            <a href='#' className='btn-futuristic text-sm !px-6 !py-3' data-hover data-cursor-hover>
              Get Started
              <ArrowUpRight className='w-4 h-4 ml-2 inline' />
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className='relative min-h-screen flex items-center pt-32 pb-20 px-6'>
        <div className='max-w-7xl mx-auto w-full'>
          <div className='stagger'>
            <div className='mb-8'>
              <span className='tag'>
                <Zap className='w-3 h-3' />
                AI Career Content Engine
              </span>
            </div>

            <h1 className='text-massive font-black mb-8'>
              <span className='block'>YOUR</span>
              <span className='block text-gradient'>CAREER</span>
              <span className='block'>SCRIPTED</span>
            </h1>

            <p className='text-xl md:text-2xl text-muted-foreground max-w-2xl mb-12 leading-relaxed'>
              AI transforms your raw experience into 
              <span className='text-foreground font-medium'> compelling STAR narratives</span> that 
              pass ATS filters and land interviews. Upload once, export everywhere.
            </p>

            <div className='flex flex-wrap gap-6'>
              <a href='#' className='btn-futuristic flex items-center gap-3' data-hover data-cursor-hover>
                Script Your Career
                <ArrowRight className='w-5 h-5' />
              </a>
              <a href='#how-it-works' className='btn-glass flex items-center gap-3' data-hover data-cursor-hover>
                See How It Works
                <ArrowUpRight className='w-4 h-4' />
              </a>
            </div>
          </div>

          <div className='absolute right-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-8'>
            {[
              { value: '95%', label: 'ATS Pass' },
              { value: '<60s', label: 'Per Script' },
              { value: '3x', label: 'More Interviews' },
            ].map((stat, i) => (
              <div key={stat.label} className='text-right float' style={{animationDelay: `${i * 0.3}s`}}>
                <div className='text-4xl font-black text-gradient'>{stat.value}</div>
                <div className='text-xs text-muted-foreground uppercase tracking-widest'>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Marquee */}
      <section className='border-y border-border/50 py-6 bg-card/30 backdrop-blur-sm'>
        <div className='marquee'>
          <div className='marquee-content'>
            {['GPT-4 POWERED', 'STAR METHODOLOGY', 'ATS OPTIMIZED', 'AWS TEXTRACT', 'INSTANT EXPORT', 'MULTI-PROVIDER AI', 'GPT-4 POWERED', 'STAR METHODOLOGY', 'ATS OPTIMIZED', 'AWS TEXTRACT', 'INSTANT EXPORT', 'MULTI-PROVIDER AI'].map((item, i) => (
              <span key={i} className='text-sm font-mono text-muted-foreground uppercase tracking-widest flex items-center gap-2'>
                {item}
                <span className='w-2 h-2 rounded-full bg-primary' />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Bento Grid */}
      <section className='py-32 px-6'>
        <div className='max-w-7xl mx-auto'>
          <div className='mb-20 stagger'>
            <span className='tag mb-4'>
              <Cpu className='w-3 h-3' />
              Features
            </span>
            <h2 className='text-5xl md:text-7xl font-black'>
              NOT YOUR
              <br />
              <span className='text-gradient'>AVERAGE</span>
              <br />
              RESUME BUILDER
            </h2>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
            {/* Large Card */}
            <div className='bento glow-border p-10 md:col-span-2 lg:row-span-2' data-hover>
              <div className='bento-shine' />
              <div className='relative z-10'>
                <div className='w-16 h-16 rounded-2xl bg-primary/10 border border-primary/30 flex items-center justify-center mb-8'>
                  <Sparkles className='w-8 h-8 text-primary' />
                </div>
                <h3 className='text-3xl md:text-4xl font-bold mb-4'>
                  AI That Actually
                  <span className='text-gradient'> Gets It</span>
                </h3>
                <p className='text-muted-foreground text-lg leading-relaxed max-w-lg'>
                  CareerScript doesn't just rewrite — it understands context, industry standards, 
                  and what hiring managers scan for. Transform weak bullet points 
                  into quantified STAR achievements in seconds.
                </p>
                <div className='mt-8 flex gap-3 flex-wrap'>
                  {['GPT-4 + Claude', 'Industry-Aware', 'STAR Methodology', 'Tone Control'].map(tag => (
                    <span key={tag} className='px-3 py-1 rounded-full text-xs font-mono bg-white/5 border border-white/10'>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className='bento glow-border p-8' data-hover>
              <div className='bento-shine' />
              <div className='relative z-10'>
                <div className='w-12 h-12 rounded-xl bg-[var(--neon-blue)]/10 border border-[var(--neon-blue)]/30 flex items-center justify-center mb-6'>
                  <Target className='w-6 h-6' style={{color: 'var(--neon-blue)'}} />
                </div>
                <h3 className='text-xl font-bold mb-2'>95% ATS Pass Rate</h3>
                <p className='text-sm text-muted-foreground'>
                  Keyword-optimized for applicant tracking systems. Your resume gets seen by humans.
                </p>
              </div>
            </div>

            <div className='bento glow-border p-8' data-hover>
              <div className='bento-shine' />
              <div className='relative z-10'>
                <div className='w-12 h-12 rounded-xl bg-[var(--neon-purple)]/10 border border-[var(--neon-purple)]/30 flex items-center justify-center mb-6'>
                  <FileText className='w-6 h-6' style={{color: 'var(--neon-purple)'}} />
                </div>
                <h3 className='text-xl font-bold mb-2'>Smart Parsing</h3>
                <p className='text-sm text-muted-foreground'>
                  Upload any PDF or DOCX. AWS Textract + AI extract every detail with 98% accuracy.
                </p>
              </div>
            </div>

            <div className='bento glow-border p-8' data-hover>
              <div className='bento-shine' />
              <div className='relative z-10'>
                <div className='w-12 h-12 rounded-xl bg-[var(--neon-pink)]/10 border border-[var(--neon-pink)]/30 flex items-center justify-center mb-6'>
                  <Zap className='w-6 h-6' style={{color: 'var(--neon-pink)'}} />
                </div>
                <h3 className='text-xl font-bold mb-2'>Under 60 Seconds</h3>
                <p className='text-sm text-muted-foreground'>
                  Upload, enhance, export. Your entire resume scripted in under a minute.
                </p>
              </div>
            </div>

            <div className='bento glow-border p-8 md:col-span-2' data-hover>
              <div className='bento-shine' />
              <div className='relative z-10 flex flex-col md:flex-row md:items-center gap-8'>
                <div className='flex-1'>
                  <h3 className='text-2xl font-bold mb-2'>Ready to stand out?</h3>
                  <p className='text-muted-foreground'>
                    Join professionals who've transformed their career narratives with AI.
                  </p>
                </div>
                <a href='#' className='btn-futuristic whitespace-nowrap !text-base' data-hover data-cursor-hover>
                  Start Now — Free
                  <ArrowRight className='w-4 h-4 ml-2 inline' />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Before/After Section */}
      <section className='py-32 px-6 border-t border-border/50'>
        <div className='max-w-7xl mx-auto'>
          <div className='mb-16 text-center stagger'>
            <span className='tag mb-4'>
              <PenTool className='w-3 h-3' />
              The Difference
            </span>
            <h2 className='text-5xl md:text-6xl font-black'>
              BEFORE &amp; <span className='text-gradient'>AFTER</span>
            </h2>
          </div>

          <div className='grid md:grid-cols-2 gap-6 max-w-5xl mx-auto'>
            <div className='bento p-8 border-destructive/20'>
              <div className='text-xs font-mono text-destructive/80 uppercase tracking-widest mb-4'>Before CareerScript</div>
              <div className='space-y-3 text-muted-foreground'>
                <p className='flex gap-3 items-start'><span className='text-destructive mt-1'>•</span> Managed a team of developers</p>
                <p className='flex gap-3 items-start'><span className='text-destructive mt-1'>•</span> Worked on improving system performance</p>
                <p className='flex gap-3 items-start'><span className='text-destructive mt-1'>•</span> Built backend services and APIs</p>
                <p className='flex gap-3 items-start'><span className='text-destructive mt-1'>•</span> Helped reduce bugs in production</p>
              </div>
            </div>

            <div className='bento glow-border p-8'>
              <div className='bento-shine' />
              <div className='relative z-10'>
                <div className='text-xs font-mono text-primary uppercase tracking-widest mb-4'>After CareerScript</div>
                <div className='space-y-3 text-foreground'>
                  <p className='flex gap-3 items-start'><span className='text-primary mt-1'>•</span> Led a cross-functional team of 8 engineers, delivering a microservices migration that reduced deployment time by 74%</p>
                  <p className='flex gap-3 items-start'><span className='text-primary mt-1'>•</span> Architected caching layer using Redis, cutting API latency from 800ms to 120ms across 50K+ daily requests</p>
                  <p className='flex gap-3 items-start'><span className='text-primary mt-1'>•</span> Designed and scaled RESTful payment APIs handling $2.3M in monthly transactions with 99.99% uptime</p>
                  <p className='flex gap-3 items-start'><span className='text-primary mt-1'>•</span> Implemented automated testing pipeline that reduced production incidents by 62% quarter-over-quarter</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id='how-it-works' className='py-32 px-6 border-t border-border/50'>
        <div className='max-w-7xl mx-auto'>
          <div className='grid lg:grid-cols-2 gap-20 items-center'>
            <div className='stagger'>
              <span className='tag mb-4'>
                <Zap className='w-3 h-3' />
                Process
              </span>
              <h2 className='text-5xl md:text-6xl font-black mb-8'>
                THREE
                <br />
                <span className='text-gradient'>STEPS</span>
              </h2>
              <p className='text-xl text-muted-foreground'>
                From upload to interview-ready, faster than you can rewrite a single bullet point.
              </p>
            </div>

            <div className='space-y-8'>
              {[
                { num: '01', title: 'UPLOAD', desc: 'Drop your existing resume. Our AI extracts every detail — experience, skills, education, projects.' },
                { num: '02', title: 'SCRIPT', desc: 'AI transforms weak bullets into quantified STAR narratives. Pick your tone: professional, bold, or warm.' },
                { num: '03', title: 'EXPORT', desc: 'Download ATS-optimized PDF, share a live web resume, or copy to LinkedIn. Done.' },
              ].map((step) => (
                <div 
                  key={step.num} 
                  className='bento p-8 flex gap-6 glow-border'
                  data-hover
                >
                  <div className='bento-shine' />
                  <div className='text-5xl font-black text-gradient'>{step.num}</div>
                  <div>
                    <h3 className='text-xl font-bold mb-1'>{step.title}</h3>
                    <p className='text-muted-foreground'>{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className='py-32 px-6 border-t border-border/50'>
        <div className='max-w-7xl mx-auto'>
          <div className='mb-16 text-center stagger'>
            <span className='tag mb-4'>
              <Users className='w-3 h-3' />
              Built For
            </span>
            <h2 className='text-5xl md:text-6xl font-black'>
              EVERY <span className='text-gradient'>CAREER STAGE</span>
            </h2>
          </div>

          <div className='grid md:grid-cols-3 gap-6'>
            {[
              { icon: Briefcase, title: 'Senior Professionals', desc: 'Translate 10+ years of experience into executive-level narratives that command attention.' },
              { icon: BarChart3, title: 'Career Changers', desc: 'Reframe transferable skills for a new industry. AI finds the story your old resume missed.' },
              { icon: Shield, title: 'New Graduates', desc: 'Turn internships, projects, and coursework into professional STAR achievements that compete.' },
            ].map(({icon: Icon, title, desc}) => (
              <div key={title} className='bento glow-border p-8' data-hover>
                <div className='bento-shine' />
                <div className='relative z-10'>
                  <div className='w-12 h-12 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center mb-6'>
                    <Icon className='w-6 h-6 text-primary' />
                  </div>
                  <h3 className='text-xl font-bold mb-2'>{title}</h3>
                  <p className='text-sm text-muted-foreground'>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className='py-32 px-6'>
        <div className='max-w-4xl mx-auto text-center stagger'>
          <h2 className='text-5xl md:text-7xl font-black mb-8'>
            READY TO
            <br />
            <span className='text-gradient'>GET HIRED?</span>
          </h2>
          <p className='text-xl text-muted-foreground mb-12 max-w-2xl mx-auto'>
            Stop sending resumes that get filtered out. Start with a career script that gets interviews.
          </p>
          <a href='#' className='btn-futuristic inline-flex items-center gap-3 text-xl !px-12 !py-6' data-hover data-cursor-hover>
            Script Your Career
            <ArrowRight className='w-6 h-6' />
          </a>
          <p className='text-sm text-muted-foreground mt-6'>
            Free to start &bull; No credit card &bull; Export unlimited
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className='border-t border-border/50 py-12 px-6'>
        <div className='max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6'>
          <div className='flex items-center gap-3'>
            <div className='w-8 h-8 rounded-lg bg-primary flex items-center justify-center'>
              <Code2 className='w-4 h-4 text-primary-foreground' />
            </div>
            <span className='font-bold'>CAREERSCRIPT</span>
          </div>
          
          <div className='flex items-center gap-8 text-sm text-muted-foreground'>
            <a href='#' className='link-underline hover:text-foreground transition-colors' data-hover>Privacy</a>
            <a href='#' className='link-underline hover:text-foreground transition-colors' data-hover>Terms</a>
            <a href='#' className='link-underline hover:text-foreground transition-colors' data-hover>Help</a>
          </div>
          
          <p className='text-sm text-muted-foreground'>
            &copy; {new Date().getFullYear()} CareerScript
          </p>
        </div>
      </footer>
    </div>
  )
}
