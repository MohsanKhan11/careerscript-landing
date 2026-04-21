'use client'

import { Mail, ArrowLeft, ArrowRight } from 'lucide-react'
import { FadeIn } from '../../components/motion'

export default function ForgotPasswordPage() {
  return (
    <div className="pt-14 min-h-screen flex items-center justify-center px-6 py-16">
      <FadeIn>
        <div className="w-full max-w-sm">
          <a href="/signin" className="inline-flex items-center gap-1.5 text-[12px] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors mb-8">
            <ArrowLeft className="w-3 h-3" /> Back to sign in
          </a>

          <h1 className="text-2xl font-extrabold tracking-tight mb-2">Reset your password</h1>
          <p className="text-[13px] text-[hsl(var(--muted-foreground))] mb-8">
            Enter the email address associated with your account and we will send you a link to reset your password.
          </p>

          <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-[11px] font-medium text-[hsl(var(--muted-foreground))] mb-1.5">Email address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[hsl(var(--muted-foreground))]" />
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--card))] pl-9 pr-4 py-2.5 text-[13px] placeholder:text-[hsl(var(--muted-foreground))]/50 focus:outline-none focus:ring-1 focus:ring-[hsl(var(--primary))] transition-colors"
                />
              </div>
            </div>
            <button type="submit" className="btn-primary w-full !py-2.5 !text-[13px]">
              Send reset link <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </form>

          <p className="text-center text-[12px] text-[hsl(var(--muted-foreground))] mt-6">
            Remember your password?{' '}
            <a href="/signin" className="text-[hsl(var(--primary))] hover:underline font-medium">Sign in</a>
          </p>
        </div>
      </FadeIn>
    </div>
  )
}
