'use client'

import { FadeIn } from '../../components/motion'

const sections = [
  {
    title: '1. Acceptance of Terms',
    content: `By accessing or using CareerScript (the "Service"), you agree to be bound by these Terms of Service. If you do not agree, you may not use the Service.\n\nThese terms apply to all users, including visitors, registered users, and anyone who accesses or uses the Service.`
  },
  {
    title: '2. Account Registration',
    content: `To use certain features, you must create an account with accurate and complete information. You are responsible for maintaining the security of your account credentials.\n\nYou must be at least 16 years of age to create an account. By registering, you represent that you meet this requirement.`
  },
  {
    title: '3. Use of the Service',
    content: `CareerScript provides AI-powered career tools including resume building, job matching, application tracking, and interview preparation. These tools are designed to assist your job search but do not guarantee employment outcomes.\n\nYou agree not to use the Service to submit false information, harass others, attempt to gain unauthorized access to our systems, or any unlawful purpose.`
  },
  {
    title: '4. Content Ownership',
    content: `You retain full ownership of all content you create, upload, or generate using CareerScript, including resumes, cover letters, and application data.\n\nBy using the Service, you grant CareerScript a limited license to process your content solely for the purpose of providing and improving the Service. This license terminates when you delete your account.`
  },
  {
    title: '5. AI-Generated Content',
    content: `CareerScript uses AI to generate resume bullet points, cover letters, interview responses, and job recommendations. While we strive for accuracy, AI-generated content may contain errors or omissions.\n\nYou are responsible for reviewing and verifying all AI-generated content before using it in job applications or other professional contexts.`
  },
  {
    title: '6. Subscription and Payment',
    content: `Free accounts have limited functionality as described on our Pricing page. Pro subscriptions are billed monthly or annually as selected. Enterprise pricing is determined on a per-agreement basis.\n\nYou may cancel your subscription at any time. Cancellation takes effect at the end of the current billing period. We do not offer refunds for partial billing periods.`
  },
  {
    title: '7. Data and Privacy',
    content: `Your use of the Service is also governed by our Privacy Policy, which describes how we collect, use, and protect your data.\n\nYou can export or delete your data at any time through your account settings.`
  },
  {
    title: '8. Limitation of Liability',
    content: `CareerScript is provided "as is" without warranties of any kind. We do not guarantee that the Service will be uninterrupted, error-free, or that AI-generated content will be accurate.\n\nIn no event shall CareerScript be liable for indirect, incidental, special, or consequential damages arising from your use of the Service.`
  },
  {
    title: '9. Termination',
    content: `We may suspend or terminate your account if you violate these Terms. You may delete your account at any time.\n\nUpon termination, your right to use the Service ceases immediately, but the provisions regarding content ownership and limitation of liability survive.`
  },
  {
    title: '10. Changes to Terms',
    content: `We may modify these Terms at any time. Material changes will be communicated via email or in-app notification at least 30 days before taking effect.\n\nContinued use of the Service after changes constitutes acceptance of the updated Terms.`
  },
  {
    title: '11. Governing Law',
    content: `These Terms are governed by the laws of the State of California, United States, without regard to conflict of law principles.\n\nAny disputes shall be resolved through binding arbitration in San Francisco, California, except where prohibited by law.`
  },
  {
    title: '12. Contact',
    content: `For questions about these Terms, contact us at legal@careerscript.xyz or write to: CareerScript Inc., 548 Market Street, Suite 36879, San Francisco, CA 94104.`
  },
]

export default function TermsPage() {
  return (
    <div className="pt-14 min-h-screen">
      <section className="pt-20 pb-16 px-6">
        <div className="mx-auto max-w-2xl">
          <FadeIn>
            <span className="section-label">Legal</span>
            <h1 className="text-3xl font-extrabold tracking-tight mb-2">Terms of Service</h1>
            <p className="text-[12px] text-[hsl(var(--muted-foreground))] mb-10">Last updated: April 1, 2026</p>
          </FadeIn>
          <FadeIn delay={0.05}>
            <div className="space-y-8">
              <p className="text-[13px] text-[hsl(var(--muted-foreground))] leading-relaxed">
                These Terms of Service govern your use of the CareerScript platform and services. Please read them carefully before using the Service.
              </p>
              {sections.map((s) => (
                <div key={s.title}>
                  <h2 className="text-[15px] font-semibold mb-3">{s.title}</h2>
                  {s.content.split('\n\n').map((p, i) => (
                    <p key={i} className="text-[13px] text-[hsl(var(--muted-foreground))] leading-relaxed mb-3">{p}</p>
                  ))}
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  )
}
