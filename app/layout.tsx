import type { Metadata } from 'next'
import { IBM_Plex_Sans, IBM_Plex_Sans_Condensed, IBM_Plex_Mono, Caveat } from 'next/font/google'
import { CustomAnalytics } from './custom-analytics'
import { WebMCPProvider } from '@/components/WebMCPProvider'
import { RwaShareBanner } from '@/components/RwaShareBanner'
import { AnimatedSketchBackground } from '@/components/ambient/AnimatedSketchBackground'
import { SITE_URL } from '@/lib/dhbvn-config'
import './globals.css'

// ── Type system: the IBM Plex superfamily ──
// One engineered, infrastructural voice — Sans for UI, Condensed for the
// board headlines, Mono for every reading on the panel.
const plexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-plex-sans',
  display: 'swap',
})

const plexCond = IBM_Plex_Sans_Condensed({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-plex-cond',
  display: 'swap',
})

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-plex-mono',
  display: 'swap',
})

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-handwritten',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'DHBVN Power Outage Tracker — Haryana Live Updates',
    template: '%s',
  },
  description:
    'Real-time power outage tracker for Haryana districts served by DHBVN. Affected feeders, areas, start times, and expected restoration — updated every 5 minutes.',
  authors: [{ name: 'DHBVN Outage Tracker', url: SITE_URL }],
  creator: 'DHBVN Outage Tracker',
  publisher: 'DHBVN Outage Tracker',
  category: 'Utilities',
  formatDetection: {
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  manifest: '/manifest.webmanifest',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon.png', sizes: '192x192', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    type: 'website',
    siteName: 'DHBVN Outage Tracker',
    locale: 'en_IN',
    url: SITE_URL,
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: 'DHBVN Power Outage Tracker — Live Haryana Status',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DHBVN Power Outage Tracker — Haryana Live Updates',
    description: 'Real-time power outage tracker for Haryana districts served by DHBVN.',
    images: [`${SITE_URL}/opengraph-image`],
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1.0,
  themeColor: '#14110d',
}

const siteSchema = [
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'DHBVN Outage Tracker',
    url: SITE_URL,
    logo: `${SITE_URL}/icon.png`,
    description:
      'Community power outage tracker providing real-time DHBVN feeder status and expected restoration times across Haryana districts.',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'DHBVN Outage Tracker',
    url: SITE_URL,
    description:
      'Track real-time electricity outages, feeder shutdowns, and power cut schedules in Haryana districts served by DHBVN.',
  },
]

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}): React.ReactElement {
  return (
    <html
      lang="en-IN"
      className={`dark ${plexSans.variable} ${plexCond.variable} ${plexMono.variable} ${caveat.variable}`}
    >
      <head>
        <meta name="color-scheme" content="dark" />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3134352375476992"
          crossOrigin="anonymous"
        />
      </head>
      <body className="relative z-10">
        <AnimatedSketchBackground />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema) }}
        />

        <div className="relative z-10">{children}</div>

        <RwaShareBanner />
        <WebMCPProvider />
        <CustomAnalytics />
      </body>
    </html>
  )
}
