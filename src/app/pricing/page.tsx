'use client'

import { Check, ArrowRight, Star, Zap, HelpCircle } from 'lucide-react'
import { FadeIn, StaggerContainer, StaggerItem, AnimatedGradientText } from '../../components/motion'
import { SpotlightCard } from '../../components/spotlight-card'
import { FAQ } from '../../components/faq'

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    desc: 'Get started and explore the platform at no cost.',
    features: [
      '1 active resume',
      'Basic AI bullet enhancement',
      '10 AI job matches per day',
      '5 tracked applications',
      'PDF export',
      'Basic ATS scoring',
    ],
    excluded: [
      'Advanced STAR narratives',
      'Unlimited job matches',
      'AI interview coach',
      'Cover letter AI',
      'Career analytics',
    ],
    cta: 'Get started free',
    href: '/signup',
    featured: false,
  },
  {
    name: 'Pro',
    price: '$19',
    period: '/month',
    desc: 'Full access to every tool. Built for serious job seekers.',
    features: [
      'Unlimited resumes',
      'Advanced STAR narrative generation',
      'Full ATS optimization and scoring',
      'Unlimited AI job matches',
      'Unlimited application tracking',
      'AI interview coach (all round types)',
      'Cover letter AI generation',
      'Career analytics dashboard',
      'One-click apply',
      'Salary intelligence',
      'Skill gap analysis',
      'Priority email support',
    ],
    excluded: [],
    cta: 'Start 14-day free trial',
    href: '/signup',
    featured: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    desc: 'For teams, universities, and career services at scale.',
    features: [
      'Everything in Pro',
      'Team and cohort management',
      'Custom AI model fine-tuning',
      'API and webhook access',
      'White-label and embedding options',
      'SSO (SAML, OIDC)',
      'SOC 2 and GDPR compliance',
      'Dedicated success manager',
      'Custom integrations',
      'SLA guarantees',
    ],
    excluded: [],
    cta: 'Contact sales',
    href: '/contact',
    featured: false,
  },
]

const comparison = [
  { feature: 'Active resumes', free: '1', pro: 'Unlimited', enterprise: 'Unlimited' },
  { feature: 'AI bullet enhancement', free: 'Basic', pro: 'Advanced STAR', enterprise: 'Custom models' },
  { feature: 'ATS scoring', free: 'Basic', pro: 'Full (0-100)', enterprise: 'Full + custom' },
  { feature: 'Job matches per day', free: '10', pro: 'Unlimited', enterprise: 'Unlimited' },
  { feature: 'Application tracking', free: '5 apps', pro: 'Unlimited', enterprise: 'Unlimited' },
  { feature: 'AI interview coach', free: false, pro: true, enterprise: true },
  { feature: 'Cover letter AI', free: false, pro: true, enterprise: true },
  { feature: 'Career analytics', free: false, pro: true, enterprise: true },
  { feature: 'One-click apply', free: false, pro: true, enterprise: true },
  { feature: 'Salary intelligence', free: false, pro: true, enterprise: true },
  { feature: 'Team management', free: false, pro: false, enterprise: true },
  { feature: 'API access', free: false, pro: false, enterprise: true },
  { feature: 'SSO', free: false, pro: false, enterprise: true },
  { feature: 'Dedicated support', free: false, pro: false, enterprise: true },
]

function CellValue({ value }: { value: boolean | string }) {
  if (typeof value === 'string') return <span className="text-[12px]">{value}</span>
  return value ? (
    <Check className="w-3.5 h-3.5 text-emerald-500 mx-auto" />
  ) : (
    <span className="block w-3.5 h-0.5 bg-[hsl(var(--muted-foreground))]/20 mx-auto rounded" />
  )
}

export default function PricingPage() {
  return (
    <div className="pt-14 min-h-screen">
      {/* Header */}
      <section className="pt-20 pb-12 px-6">
        <div className="mx-auto max-w-3xl text-center">
          <FadeIn>
            <span className="section-label">Pricing</span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
              Simple, transparent <AnimatedGradientText>pricing.</AnimatedGradientText>
            </h1>
            <p className="section-desc max-w-md mx-auto">
              Start free. Upgrade when you are ready. Cancel anytime. No hidden fees, no surprise charges.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Plans */}
      <section className="pb-20 px-6">
        <div className="mx-auto max-w-4xl">
          <StaggerContainer className="grid md:grid-cols-3 gap-4" staggerDelay={0.06}>
            {plans.map((plan) => (
              <StaggerItem key={plan.name}>
                <SpotlightCard className={`h-full ${plan.featured ? 'ring-1 ring-[hsl(var(--primary))]/30' : ''}`}>
                  <div className="p-6 flex flex-col h-full">
                    {plan.featured && (
                      <div className="inline-flex self-start items-center gap-1 rounded-full bg-[hsl(var(--primary))]/10 px-2.5 py-0.5 mb-3">
                        <Star className="h-2.5 w-2.5 fill-[hsl(var(--primary))] text-[hsl(var(--primary))]" />
                        <span className="text-[9px] font-bold text-[hsl(var(--primary))] uppercase tracking-wider">Most popular</span>
                      </div>
                    )}
                    <h3 className="text-[15px] font-semibold">{plan.name}</h3>
                    <div className="mt-2 mb-1">
                      <span className="text-3xl font-extrabold">{plan.price}</span>
                      {plan.period && <span className="text-[12px] text-[hsl(var(--muted-foreground))] ml-1">{plan.period}</span>}
                    </div>
                    <p className="text-[12px] text-[hsl(var(--muted-foreground))] mb-5">{plan.desc}</p>
                    <ul className="space-y-2 mb-6 flex-1">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-[12px] text-[hsl(var(--muted-foreground))]">
                          <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />{f}
                        </li>
                      ))}
                    </ul>
                    <a href={plan.href} className={`${plan.featured ? 'btn-primary' : 'btn-secondary'} !text-[13px]`}>
                      {plan.cta} <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Feature Comparison */}
      <section className="py-16 px-6 border-t border-[hsl(var(--border))]">
        <div className="mx-auto max-w-3xl">
          <FadeIn>
            <h2 className="text-xl font-bold text-center mb-8">Compare plans</h2>
          </FadeIn>
          <FadeIn delay={0.05}>
            <div className="rounded-xl border border-[hsl(var(--border))] overflow-x-auto">
              <table className="w-full min-w-[500px]">
                <thead>
                  <tr className="bg-[hsl(var(--card))]">
                    <th className="text-left text-[11px] font-semibold px-4 py-3">Feature</th>
                    <th className="text-center text-[11px] font-semibold px-4 py-3">Free</th>
                    <th className="text-center text-[11px] font-semibold px-4 py-3 text-[hsl(var(--primary))]">Pro</th>
                    <th className="text-center text-[11px] font-semibold px-4 py-3">Enterprise</th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((row, i) => (
                    <tr key={row.feature} className={i % 2 === 0 ? '' : 'bg-[hsl(var(--card))]/50'}>
                      <td className="text-[12px] text-[hsl(var(--muted-foreground))] px-4 py-2.5">{row.feature}</td>
                      <td className="text-center px-4 py-2.5"><CellValue value={row.free} /></td>
                      <td className="text-center px-4 py-2.5"><CellValue value={row.pro} /></td>
                      <td className="text-center px-4 py-2.5"><CellValue value={row.enterprise} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-6 border-t border-[hsl(var(--border))]">
        <div className="mx-auto max-w-2xl">
          <FadeIn>
            <h2 className="text-xl font-bold text-center mb-8">Frequently asked questions</h2>
          </FadeIn>
          <FadeIn delay={0.05}><FAQ /></FadeIn>
        </div>
      </section>
    </div>
  )
}
