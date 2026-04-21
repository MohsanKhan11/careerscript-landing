'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'

const faqs = [
  {
    q: 'How is CareerScript different from LinkedIn or Indeed?',
    a: 'Unlike traditional job boards that rely on keyword search, CareerScript uses AI to understand your full profile and match you with jobs proactively. You also get an integrated resume builder, application tracker, and interview coach, so you manage your entire search in one platform instead of juggling five different tools.',
  },
  {
    q: 'Where do CareerScript job listings come from?',
    a: 'We aggregate listings from company career pages, major job boards, and verified recruiter postings. Every listing is deduplicated and verified, so you never waste time on expired or fake postings. We currently index 500,000+ active positions from 50,000+ companies.',
  },
  {
    q: 'What does ATS-optimized mean?',
    a: 'Applicant Tracking Systems (ATS) are software that companies use to filter resumes before a human sees them. Over 98% of Fortune 500 companies use them. Our AI ensures your resume uses the right keywords, formatting, and structure to pass these automated filters. We score each resume 0 to 100 against ATS criteria so you know exactly where you stand.',
  },
  {
    q: 'How does the AI interview coach work?',
    a: 'Our AI simulates real interviews tailored to the specific role and company. It generates behavioral, technical, and case questions from real interview databases. After each response, you receive a scored evaluation with specific improvements. Sessions are saved so you can track your readiness over time.',
  },
  {
    q: 'Is CareerScript free to use?',
    a: 'Yes. The free plan includes 1 active resume, basic AI enhancement, 10 daily job matches, and 5 tracked applications. The Pro plan ($19/month) unlocks unlimited resumes, full ATS optimization, unlimited matching, interview coaching, and career analytics. You can upgrade or cancel anytime.',
  },
  {
    q: 'Will CareerScript share my personal information?',
    a: 'Never. Your data is encrypted at rest and in transit. We are SOC 2 compliant and GDPR ready. Your resume content is never sold, shared, or used to train AI models. You can export or delete all your data at any time with one click.',
  },
  {
    q: 'What regions does CareerScript cover?',
    a: 'We currently index jobs across the United States, Canada, the United Kingdom, and the EU. Remote-friendly roles from global companies are also included. We are expanding to APAC and LATAM markets in 2026.',
  },
]

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <div className="space-y-2">
      {faqs.map((faq, i) => {
        const isOpen = open === i
        return (
          <div
            key={i}
            className="rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] overflow-hidden transition-colors hover:border-[hsl(var(--border))]/80"
          >
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="w-full flex items-center justify-between px-5 py-4 text-left"
            >
              <span className="text-[14px] font-medium pr-4">{faq.q}</span>
              <div className="shrink-0 w-6 h-6 rounded-md bg-[hsl(var(--muted))] flex items-center justify-center">
                {isOpen
                  ? <Minus className="w-3 h-3 text-[hsl(var(--muted-foreground))]" />
                  : <Plus className="w-3 h-3 text-[hsl(var(--muted-foreground))]" />
                }
              </div>
            </button>
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <div className="px-5 pb-4 text-[13px] text-[hsl(var(--muted-foreground))] leading-relaxed">
                    {faq.a}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
