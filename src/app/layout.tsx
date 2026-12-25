import type { Metadata } from 'next'
import { Spline_Sans } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { Analytics } from '@vercel/analytics/next'

const splineSans = Spline_Sans({
  subsets: ['latin'],
  variable: '--font-spline',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://theskateworkshop.app'),
  title: 'The Skate Workshop App | Mobile Skateboarding Coaching',
  description: 'Backed by Willy Santos, coach with Commission Skateboard France and athletes around the world. Mobile skateboarding coaching app featuring video analysis, session booking, and a 137-trick library.',
  keywords: 'skateboarding app, mobile skate training, skateboarding coaching, elite skate training, Willy Santos, professional skateboarding, skate lessons',
  authors: [{ name: 'The Skate Workshop App' }],
  icons: {
    icon: [
      { url: '/favicon-32x32.png?v=5', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png?v=5', sizes: '16x16', type: 'image/png' },
      { url: '/favicon.ico?v=5', sizes: 'any' },
    ],
    shortcut: '/favicon.ico?v=5',
    apple: { url: '/apple-touch-icon.png?v=5', sizes: '180x180', type: 'image/png' },
  },
  manifest: '/site.webmanifest',
  openGraph: {
    title: 'The Skate Workshop App | Mobile Skateboarding Coaching',
    description: 'Backed by Willy Santos. Mobile skateboarding coaching app with video feedback from your coach and progress tracking.',
    url: 'https://theskateworkshop.app',
    siteName: 'The Skate Workshop App',
    images: [
      {
        url: '/og-image.png?v=5',
        width: 1200,
        height: 630,
        alt: 'The Skate Workshop App Logo',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Skate Workshop App | Mobile Skateboarding Coaching',
    description: 'Backed by Willy Santos. Mobile app for skaters.',
    images: ['/og-image.png?v=5'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#D7232B" />
      </head>
      <body className={`${splineSans.variable} ${splineSans.className} overflow-x-hidden antialiased bg-background text-white`}>
        <Navigation />
        <main id="main-content" className="relative">
          {children}
        </main>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
