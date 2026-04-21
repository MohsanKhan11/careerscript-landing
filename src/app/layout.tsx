import type {Metadata} from 'next'
import '../styles/globals.css'

export const metadata: Metadata = {
  title: 'CareerScript — AI That Writes Your Career Story',
  description:
    'AI-powered career content engine. Transform raw experience into compelling STAR narratives, ATS-optimized resumes, and career stories that get you hired.',
  keywords: [
    'AI resume builder',
    'career script',
    'STAR methodology',
    'ATS optimization',
    'AI career writer',
    'resume narrative',
    'career storytelling'
  ],
  authors: [{name: 'CareerScript'}],
  creator: 'CareerScript',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://careerscript.xyz',
    siteName: 'CareerScript',
    title: 'CareerScript — AI That Writes Your Career Story',
    description:
      'Transform raw experience into compelling STAR narratives that get you hired.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CareerScript — AI That Writes Your Career Story',
    description:
      'Transform raw experience into compelling STAR narratives that get you hired.',
  },
}

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang='en' suppressHydrationWarning>
      <head>
        <meta httpEquiv='X-Content-Type-Options' content='nosniff' />
      </head>
      <body
        className='antialiased min-h-screen bg-background text-foreground'
        suppressHydrationWarning
      >
        <main className='flex-1'>{children}</main>
      </body>
    </html>
  )
}
