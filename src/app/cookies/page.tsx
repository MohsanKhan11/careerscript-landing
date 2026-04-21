'use client'

import { FadeIn } from '../../components/motion'

const sections = [
  {
    title: '1. What Are Cookies',
    content: `Cookies are small text files stored on your device when you visit a website. They help the site remember your preferences, keep you signed in, and understand how you use the service.`
  },
  {
    title: '2. Cookies We Use',
    content: `Essential cookies: Required for the Service to function. These include session cookies that keep you signed in and CSRF protection tokens. These cannot be disabled.\n\nPreference cookies: Store your settings such as theme (light/dark mode), language, and display preferences.\n\nAnalytics cookies: Help us understand how users interact with the platform, which features are most used, and where users encounter issues. These are anonymized and can be disabled in your account settings.`
  },
  {
    title: '3. Cookies We Do Not Use',
    content: `We do not use advertising or tracking cookies. We do not share cookie data with advertising networks. We do not use cross-site tracking pixels or fingerprinting technologies.`
  },
  {
    title: '4. Third-Party Cookies',
    content: `Our authentication providers (Google, GitHub) may set their own cookies during the sign-in process. Our payment processor (Stripe) may set cookies during checkout. These are governed by their respective privacy policies.`
  },
  {
    title: '5. Managing Cookies',
    content: `You can disable optional cookies in your CareerScript account settings. You can also manage cookies through your browser settings, though disabling essential cookies may prevent the Service from functioning properly.\n\nMost browsers allow you to view, manage, and delete cookies through their privacy settings.`
  },
  {
    title: '6. Updates',
    content: `We may update this Cookie Policy as our use of cookies evolves. Changes will be reflected on this page with an updated date.\n\nFor questions about our cookie practices, contact us at privacy@careerscript.xyz.`
  },
]

export default function CookiePolicyPage() {
  return (
    <div className="pt-14 min-h-screen">
      <section className="pt-20 pb-16 px-6">
        <div className="mx-auto max-w-2xl">
          <FadeIn>
            <span className="section-label">Legal</span>
            <h1 className="text-3xl font-extrabold tracking-tight mb-2">Cookie Policy</h1>
            <p className="text-[12px] text-[hsl(var(--muted-foreground))] mb-10">Last updated: April 1, 2026</p>
          </FadeIn>
          <FadeIn delay={0.05}>
            <div className="space-y-8">
              <p className="text-[13px] text-[hsl(var(--muted-foreground))] leading-relaxed">
                This Cookie Policy explains how CareerScript uses cookies and similar technologies when you visit our website or use our platform.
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
