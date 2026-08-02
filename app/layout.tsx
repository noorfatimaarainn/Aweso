import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Fraunces, Jost } from 'next/font/google'
import './globals.css'

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  style: ['normal', 'italic'],
})

const jost = Jost({
  subsets: ['latin'],
  variable: '--font-jost',
})

export const metadata: Metadata = {
  title: 'Lumina Homestays — Boutique Residences for the Modern Traveler',
  description:
    'A curated collection of design-led suites and lofts. Lumina Homestays pairs the soul of a private residence with the polish of a five-star stay.',
  openGraph: {
    title: 'Lumina Homestays — Boutique Residences for the Modern Traveler',
    description:
      'A curated collection of design-led suites and lofts, pairing the soul of a private residence with the polish of a five-star stay.',
    type: 'website',
    images: [{ url: '/suites/aurora-1.png', width: 1200, height: 630, alt: 'The Aurora Penthouse at dusk' }],
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0b0b0d',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${fraunces.variable} ${jost.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
