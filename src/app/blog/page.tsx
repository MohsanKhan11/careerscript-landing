'use client'

import { ArrowRight, Clock, User } from 'lucide-react'
import { FadeIn, StaggerContainer, StaggerItem, AnimatedGradientText } from '../../components/motion'
import { SpotlightCard } from '../../components/spotlight-card'

const posts = [
  {
    title: 'How to Beat ATS Systems in 2026: The Complete Guide',
    excerpt: 'Over 98% of Fortune 500 companies use Applicant Tracking Systems. Here is exactly how to format your resume, choose keywords, and structure content to pass automated screening.',
    category: 'Resume Tips',
    author: 'Sarah Martinez',
    date: 'Apr 18, 2026',
    readTime: '8 min read',
    featured: true,
  },
  {
    title: 'The STAR Method: Writing Resume Bullets That Get Interviews',
    excerpt: 'Transform vague job descriptions into compelling narratives using the Situation, Task, Action, Result framework. With real before-and-after examples.',
    category: 'Career Guides',
    author: 'James Park',
    date: 'Apr 14, 2026',
    readTime: '6 min read',
    featured: false,
  },
  {
    title: '10 Most Common Behavioral Interview Questions (and How to Answer)',
    excerpt: 'A breakdown of the questions asked most frequently at Google, Amazon, and Meta, with structured answer frameworks and example responses.',
    category: 'Interview Prep',
    author: 'Priya Sharma',
    date: 'Apr 10, 2026',
    readTime: '10 min read',
    featured: false,
  },
  {
    title: 'Remote Job Market 2026: Trends, Salaries, and Where to Look',
    excerpt: 'Analysis of 50,000+ remote job postings. Which roles are growing, what companies are hiring, and how compensation compares to in-office positions.',
    category: 'Market Insights',
    author: 'Marcus Johnson',
    date: 'Apr 6, 2026',
    readTime: '7 min read',
    featured: false,
  },
  {
    title: 'How CareerScript Users Land 3x More Interviews',
    excerpt: 'A data-driven look at how AI-optimized resumes and targeted job matching improve interview callback rates, based on 10,000+ user outcomes.',
    category: 'Case Study',
    author: 'Alex Chen',
    date: 'Mar 28, 2026',
    readTime: '5 min read',
    featured: false,
  },
  {
    title: 'Salary Negotiation: The Script That Works Every Time',
    excerpt: 'A word-for-word negotiation framework used by career coaches at top MBA programs. Tested across 500+ offers with an average increase of 15%.',
    category: 'Career Guides',
    author: 'Lisa Wang',
    date: 'Mar 22, 2026',
    readTime: '9 min read',
    featured: false,
  },
]

export default function BlogPage() {
  const [featured, ...rest] = posts

  return (
    <div className="pt-14 min-h-screen">
      {/* Header */}
      <section className="pt-20 pb-12 px-6">
        <div className="mx-auto max-w-3xl text-center">
          <FadeIn>
            <span className="section-label">Blog</span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
              Career insights and <AnimatedGradientText>resources.</AnimatedGradientText>
            </h1>
            <p className="section-desc max-w-md mx-auto">
              Guides, tips, and data-driven analysis to help you navigate your job search.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Featured Post */}
      <section className="pb-12 px-6">
        <div className="mx-auto max-w-4xl">
          <FadeIn>
            <SpotlightCard>
              <div className="p-6 md:p-8">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[10px] font-bold text-[hsl(var(--primary))] bg-[hsl(var(--primary))]/10 px-2 py-0.5 rounded-full uppercase tracking-wider">Featured</span>
                  <span className="text-[10px] text-[hsl(var(--muted-foreground))]">{featured.category}</span>
                </div>
                <h2 className="text-xl font-bold mb-3">{featured.title}</h2>
                <p className="text-[13px] text-[hsl(var(--muted-foreground))] leading-relaxed mb-4 max-w-2xl">{featured.excerpt}</p>
                <div className="flex items-center gap-4 text-[11px] text-[hsl(var(--muted-foreground))]">
                  <span className="flex items-center gap-1"><User className="w-3 h-3" />{featured.author}</span>
                  <span>{featured.date}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{featured.readTime}</span>
                </div>
              </div>
            </SpotlightCard>
          </FadeIn>
        </div>
      </section>

      {/* Post Grid */}
      <section className="pb-20 px-6 border-t border-[hsl(var(--border))] pt-12">
        <div className="mx-auto max-w-4xl">
          <FadeIn>
            <h2 className="text-lg font-bold mb-6">Latest articles</h2>
          </FadeIn>
          <StaggerContainer className="grid md:grid-cols-2 gap-4" staggerDelay={0.04}>
            {rest.map((post) => (
              <StaggerItem key={post.title}>
                <SpotlightCard className="h-full">
                  <div className="p-5 flex flex-col h-full">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-[9px] font-semibold text-[hsl(var(--primary))] bg-[hsl(var(--primary))]/10 px-1.5 py-0.5 rounded uppercase tracking-wider">{post.category}</span>
                    </div>
                    <h3 className="text-[14px] font-semibold mb-2 leading-snug">{post.title}</h3>
                    <p className="text-[12px] text-[hsl(var(--muted-foreground))] leading-relaxed mb-4 flex-1">{post.excerpt}</p>
                    <div className="flex items-center justify-between text-[10px] text-[hsl(var(--muted-foreground))] pt-3 border-t border-[hsl(var(--border))]">
                      <span>{post.author}</span>
                      <span className="flex items-center gap-1"><Clock className="w-2.5 h-2.5" />{post.readTime}</span>
                    </div>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </div>
  )
}
