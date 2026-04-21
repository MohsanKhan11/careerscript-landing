'use client'

import { Shield, Lock, Server, Eye, FileCheck, AlertTriangle, ArrowRight } from 'lucide-react'
import { FadeIn, StaggerContainer, StaggerItem } from '../../components/motion'
import { SpotlightCard } from '../../components/spotlight-card'

const practices = [
  {
    icon: Lock,
    title: 'Encryption',
    desc: 'All data is encrypted at rest (AES-256) and in transit (TLS 1.3). Database backups are encrypted with separate keys stored in hardware security modules.',
  },
  {
    icon: Server,
    title: 'Infrastructure',
    desc: 'Hosted on SOC 2 Type II certified cloud infrastructure in the United States. All production systems run in isolated virtual private clouds with network-level segmentation.',
  },
  {
    icon: Shield,
    title: 'Access Control',
    desc: 'Role-based access control with least-privilege principles. All administrative access requires MFA and is logged. Employee access to user data is audited quarterly.',
  },
  {
    icon: Eye,
    title: 'Monitoring',
    desc: '24/7 infrastructure monitoring with automated alerting. Intrusion detection systems analyze network traffic patterns. All access logs are retained for 12 months.',
  },
  {
    icon: FileCheck,
    title: 'Compliance',
    desc: 'SOC 2 Type II certified. GDPR compliant with Data Processing Agreements available. We conduct annual third-party penetration testing and publish summary reports.',
  },
  {
    icon: AlertTriangle,
    title: 'Incident Response',
    desc: 'Documented incident response plan with defined escalation paths. We commit to notifying affected users within 72 hours of confirmed data breaches, as required by GDPR.',
  },
]

export default function SecurityPage() {
  return (
    <div className="pt-14 min-h-screen">
      <section className="pt-20 pb-16 px-6">
        <div className="mx-auto max-w-3xl text-center">
          <FadeIn>
            <span className="section-label">Security</span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
              Your data security is our priority
            </h1>
            <p className="section-desc max-w-lg mx-auto">
              We take a defense-in-depth approach to protecting your personal and career data. Here is how we keep your information safe.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="pb-16 px-6">
        <div className="mx-auto max-w-4xl">
          <StaggerContainer className="grid md:grid-cols-2 gap-3" staggerDelay={0.04}>
            {practices.map((p) => (
              <StaggerItem key={p.title}>
                <SpotlightCard className="h-full">
                  <div className="p-5 flex gap-4">
                    <div className="w-9 h-9 rounded-lg bg-[hsl(var(--primary))]/10 flex items-center justify-center shrink-0">
                      <p.icon className="w-4 h-4 text-[hsl(var(--primary))]" />
                    </div>
                    <div>
                      <h3 className="text-[14px] font-semibold mb-1">{p.title}</h3>
                      <p className="text-[12px] text-[hsl(var(--muted-foreground))] leading-relaxed">{p.desc}</p>
                    </div>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section className="py-12 px-6 border-t border-[hsl(var(--border))]">
        <div className="mx-auto max-w-2xl">
          <FadeIn>
            <h2 className="text-xl font-bold mb-6">AI data handling</h2>
            <div className="space-y-4 text-[13px] text-[hsl(var(--muted-foreground))] leading-relaxed">
              <p>Your resume content and career data are processed by our AI systems solely to provide you with optimized resume bullets, job matches, and interview preparation. This data is never used to train general-purpose AI models.</p>
              <p>AI processing occurs on our own infrastructure. We do not send your full resume to third-party AI providers. Where we use external LLM APIs, we send only isolated, anonymized text fragments with no personally identifiable information.</p>
              <p>You can request a complete export of all data we hold about you, or request permanent deletion, at any time through your account settings or by emailing security@careerscript.xyz.</p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-12 px-6 border-t border-[hsl(var(--border))]">
        <div className="mx-auto max-w-xl text-center">
          <FadeIn>
            <h2 className="text-xl font-bold mb-3">Report a vulnerability</h2>
            <p className="section-desc mb-6">We appreciate responsible disclosure. If you discover a security issue, please report it to security@careerscript.xyz.</p>
            <a href="/contact" className="btn-secondary">
              Contact security team <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </FadeIn>
        </div>
      </section>
    </div>
  )
}
