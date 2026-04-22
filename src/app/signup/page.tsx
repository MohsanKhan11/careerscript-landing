'use client'

import { useState } from 'react'
import { Mail, Lock, Eye, EyeOff, ArrowRight, User, Check } from 'lucide-react'
import { FadeIn } from '../../components/motion'

export default function SignUpPage() {
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className="pt-14 min-h-screen flex flex-col lg:flex-row">
      {/* Left: Form */}
      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 py-10 sm:py-16">
        <FadeIn>
          <div className="w-full max-w-sm">
            <div className="mb-8">
              <h1 className="text-2xl font-extrabold tracking-tight mb-2">Create your account</h1>
              <p className="text-[13px] text-[hsl(var(--muted-foreground))]">
                Start your AI-powered job search for free
              </p>
            </div>

            <div className="space-y-3 mb-6">
              <button className="w-full flex items-center justify-center gap-2.5 rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-4 py-2.5 text-[13px] font-medium hover:bg-[hsl(var(--muted))]/50 transition-colors">
                <svg className="w-4 h-4" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
                Sign up with Google
              </button>
              <button className="w-full flex items-center justify-center gap-2.5 rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-4 py-2.5 text-[13px] font-medium hover:bg-[hsl(var(--muted))]/50 transition-colors">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                Sign up with GitHub
              </button>
            </div>

            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[hsl(var(--border))]" />
              </div>
              <div className="relative flex justify-center text-[11px]">
                <span className="bg-[hsl(var(--background))] px-3 text-[hsl(var(--muted-foreground))]">or continue with email</span>
              </div>
            </div>

            <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-[11px] font-medium text-[hsl(var(--muted-foreground))] mb-1.5">Full name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[hsl(var(--muted-foreground))]" />
                  <input type="text" placeholder="Your full name" className="w-full rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--card))] pl-9 pr-4 py-2.5 text-[13px] placeholder:text-[hsl(var(--muted-foreground))]/50 focus:outline-none focus:ring-1 focus:ring-[hsl(var(--primary))] transition-colors" />
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-medium text-[hsl(var(--muted-foreground))] mb-1.5">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[hsl(var(--muted-foreground))]" />
                  <input type="email" placeholder="you@example.com" className="w-full rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--card))] pl-9 pr-4 py-2.5 text-[13px] placeholder:text-[hsl(var(--muted-foreground))]/50 focus:outline-none focus:ring-1 focus:ring-[hsl(var(--primary))] transition-colors" />
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-medium text-[hsl(var(--muted-foreground))] mb-1.5">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[hsl(var(--muted-foreground))]" />
                  <input type={showPassword ? 'text' : 'password'} placeholder="Min 8 characters" className="w-full rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--card))] pl-9 pr-10 py-2.5 text-[13px] placeholder:text-[hsl(var(--muted-foreground))]/50 focus:outline-none focus:ring-1 focus:ring-[hsl(var(--primary))] transition-colors" />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]">
                    {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
              <button type="submit" className="btn-primary w-full !py-2.5 !text-[13px] mt-2">
                Create account <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </form>

            <p className="text-[10px] text-[hsl(var(--muted-foreground))] text-center mt-4 leading-relaxed">
              By creating an account, you agree to our{' '}
              <a href="/terms" className="text-[hsl(var(--primary))] hover:underline">Terms of Service</a>{' '}
              and{' '}
              <a href="/privacy" className="text-[hsl(var(--primary))] hover:underline">Privacy Policy</a>.
            </p>

            <p className="text-center text-[12px] text-[hsl(var(--muted-foreground))] mt-5">
              Already have an account?{' '}
              <a href="/signin" className="text-[hsl(var(--primary))] hover:underline font-medium">Sign in</a>
            </p>
          </div>
        </FadeIn>
      </div>

      {/* Right: Benefits */}
      <div className="hidden lg:flex flex-1 items-center justify-center bg-[hsl(var(--card))] border-l border-[hsl(var(--border))] px-12">
        <FadeIn delay={0.1}>
          <div className="max-w-sm">
            <h2 className="text-xl font-bold mb-6">Everything you need to land your next role</h2>
            <div className="space-y-4">
              {[
                { title: 'AI Resume Builder', desc: 'ATS-optimized resumes with STAR methodology bullet points' },
                { title: 'Smart Job Matching', desc: '500K+ jobs ranked by compatibility with your profile' },
                { title: 'Application Tracker', desc: 'Pipeline view from Applied to Offer with reminders' },
                { title: 'Interview Coach', desc: 'AI mock interviews tailored to your target role and company' },
                { title: 'Career Analytics', desc: 'Track response rates, optimize strategy with data' },
              ].map((b) => (
                <div key={b.title} className="flex gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-emerald-500" />
                  </div>
                  <div>
                    <div className="text-[13px] font-semibold">{b.title}</div>
                    <div className="text-[11px] text-[hsl(var(--muted-foreground))]">{b.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  )
}
