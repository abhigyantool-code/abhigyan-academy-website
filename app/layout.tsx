import type { Metadata, Viewport } from 'next'
import { Barlow, Barlow_Condensed } from 'next/font/google'

import { ChatWidget } from '@/components/platform/chat-widget'
import { Providers } from '@/components/providers'
import './globals.css'

const barlow = Barlow({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-barlow',
  display: 'swap',
})

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-barlow-condensed',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://abhigyanacademy.com'),
  title: 'Abhigyan Academy | Best NDA, CDS, AFCAT, CAPF & SSB Coaching in Guwahati',
  description:
    "Guwahati's No.1 defence coaching institute since 1993. NDA, CDS, AFCAT, CAPF, SSB, Agniveer and Merchant Navy coaching with ex-army mentors, eligibility checker, weekly mock tests and lifetime coaching till selection.",
  keywords: [
    'NDA coaching in Guwahati',
    'CDS coaching in Guwahati',
    'AFCAT coaching Guwahati',
    'CAPF coaching Guwahati',
    'SSB interview coaching Assam',
    'defence eligibility checker',
    'Abhigyan Academy',
  ],
  openGraph: {
    title: 'Abhigyan Academy | Think Defence, Think Abhigyan',
    description:
      'NDA, CDS, AFCAT, CAPF & SSB coaching in Guwahati with a 30+ year legacy, free eligibility checker, and lifetime coaching till selection.',
    images: ['/images/hero-parade.webp'],
    locale: 'en_IN',
    type: 'website',
  },
  icons: {
    icon: '/images/logo.png',
    apple: '/images/logo.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#16241c',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${barlow.variable} ${barlowCondensed.variable} bg-background`}>
      <body className="antialiased">
        <Providers>
          {children}
          <ChatWidget />
        </Providers>
      </body>
    </html>
  )
}
