import type { Metadata } from 'next'
import '../styles/globals.css'

export const metadata: Metadata = {
  title: 'CareerScript | AI Resume Intelligence',
  description:
    'Transform raw work experience into compelling, ATS-optimized STAR narratives. Upload your resume, let AI rewrite your career story, and land more interviews.',
  keywords: [
    'AI resume builder',
    'STAR methodology',
    'ATS optimization',
    'AI career writer',
    'resume narrative',
  ],
  authors: [{ name: 'CareerScript' }],
  creator: 'CareerScript',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://careerscript.xyz',
    siteName: 'CareerScript',
    title: 'CareerScript | AI Resume Intelligence',
    description: 'Transform raw experience into compelling STAR narratives that get you hired.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CareerScript | AI Resume Intelligence',
    description: 'Transform raw experience into compelling STAR narratives that get you hired.',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="antialiased min-h-screen" suppressHydrationWarning>
        {children}
      </body>
    </html>
  )
}
