'use client'

import { FadeIn } from '../../components/motion'

const sections = [
  {
    title: '1. Information We Collect',
    paragraphs: [
      'When you create a CareerScript account, we collect your name, email address, and password. When you use our platform, we also collect resume content you upload or create, job search preferences, application tracking data, and usage analytics.',
      'We do not collect sensitive personal data such as race, ethnicity, political opinions, or health information unless you explicitly include it in your resume content.',
    ],
  },
  {
    title: '2. How We Use Your Information',
    paragraphs: [
      'We use your information to provide and improve our services, including AI-powered resume optimization, job matching, application tracking, and interview preparation. We also use aggregated, anonymized data to improve our AI models and platform performance.',
      'We never sell your personal data to third parties. Your resume content is never shared with employers or recruiters without your explicit consent.',
    ],
  },
  {
    title: '3. AI and Data Processing',
    paragraphs: [
      'Our AI models process your resume content and job preferences to generate optimized resume bullets, job match scores, and interview practice questions. This processing is performed securely and your data is not used to train general-purpose AI models.',
      'You retain full ownership of all content you create or upload to CareerScript.',
    ],
  },
  {
    title: '4. Data Storage and Security',
    paragraphs: [
      'All data is encrypted at rest using AES-256 and in transit using TLS 1.3. We store data on SOC 2 Type II certified infrastructure hosted in the United States. We conduct regular security audits and penetration testing.',
      'Access to user data is strictly limited to authorized personnel who require it to provide support or maintain the service.',
    ],
  },
  {
    title: '5. Data Retention and Deletion',
    paragraphs: [
      'We retain your account data for as long as your account is active. You can request deletion of your account and all associated data at any time through your account settings or by contacting us at privacy@careerscript.xyz.',
      'Upon deletion, all personal data is permanently removed from our systems within 30 days, except where retention is required by law.',
    ],
  },
  {
    title: '6. Cookies and Tracking',
    paragraphs: [
      'We use essential cookies to maintain your session and preferences. We use analytics cookies (which can be disabled) to understand how users interact with our platform.',
      'We do not use advertising cookies or share browsing data with advertising networks. See our Cookie Policy for details.',
    ],
  },
  {
    title: '7. Third-Party Services',
    paragraphs: [
      'We use third-party services for authentication (Google, GitHub), payment processing (Stripe), email delivery (Resend), and analytics. Each provider is vetted for security and privacy compliance.',
      'We share only the minimum data necessary for these services to function.',
    ],
  },
  {
    title: '8. Your Rights',
    paragraphs: [
      'You have the right to access, correct, export, or delete your personal data at any time. If you are located in the EU, you have additional rights under GDPR, including the right to data portability and the right to object to processing.',
      'To exercise any of these rights, contact us at privacy@careerscript.xyz.',
    ],
  },
  {
    title: '9. Changes to This Policy',
    paragraphs: [
      'We may update this Privacy Policy from time to time. We will notify you of significant changes via email or an in-app notification. Continued use of the service after changes constitutes acceptance of the updated policy.',
    ],
  },
  {
    title: '10. Contact',
    paragraphs: [
      'For privacy-related questions or concerns, contact our Data Protection Officer at privacy@careerscript.xyz or write to: CareerScript Inc., 548 Market Street, Suite 36879, San Francisco, CA 94104.',
    ],
  },
]

export default function PrivacyPage() {
  return (
    <div className="pt-14 min-h-screen">
      <section className="pt-20 pb-16 px-6">
        <div className="mx-auto max-w-2xl">
          <FadeIn>
            <span className="section-label">Legal</span>
            <h1 className="text-3xl font-extrabold tracking-tight mb-2">Privacy Policy</h1>
            <p className="text-[12px] text-[hsl(var(--muted-foreground))] mb-10">Last updated: April 1, 2026</p>
          </FadeIn>
          <FadeIn delay={0.05}>
            <div className="space-y-8">
              <p className="text-[13px] text-[hsl(var(--muted-foreground))] leading-relaxed">
                At CareerScript, your privacy is fundamental to how we build and operate our platform. This Privacy Policy explains what data we collect, how we use it, and your rights regarding your personal information.
              </p>
              {sections.map((s) => (
                <div key={s.title}>
                  <h2 className="text-[15px] font-semibold mb-3">{s.title}</h2>
                  {s.paragraphs.map((p, i) => (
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
