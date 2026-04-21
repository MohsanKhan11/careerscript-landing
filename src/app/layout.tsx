import type { Metadata } from 'next'
import '../styles/globals.css'
import { Nav } from '../components/nav'
import { Footer } from '../components/footer'

export const metadata: Metadata = {
  title: 'CareerScript | AI Career Intelligence Platform',
  description:
    'AI-matched jobs, ATS-optimized resumes, application tracking, and mock interviews. Everything you need to land your next role, in one platform.',
  keywords: [
    'AI resume builder',
    'ATS optimization',
    'job matching',
    'interview prep',
    'career platform',
    'application tracker',
  ],
  authors: [{ name: 'CareerScript' }],
  creator: 'CareerScript',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://careerscript.xyz',
    siteName: 'CareerScript',
    title: 'CareerScript | AI Career Intelligence Platform',
    description: 'AI-matched jobs, ATS-optimized resumes, application tracking, and mock interviews.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CareerScript | AI Career Intelligence Platform',
    description: 'AI-matched jobs, ATS-optimized resumes, application tracking, and mock interviews.',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="antialiased min-h-screen" suppressHydrationWarning>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
