import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import './globals.css'
import { Analytics } from '@/components/Analytics'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'LUXERRAM — Yaratıcılık Lüksle Buluşuyor',
  description: 'Ultra-lüks kreatif ajans. Premium marka kimliği, sosyal medya üretimi ve stratejik danışmanlık. Ankara\'da tasarlandı. Vizyonerler için.',
  keywords: ['creative agency', 'luxury branding', 'social media production', 'ankara', 'advertising', 'web design'],
  authors: [{ name: 'Luxerram' }],
  creator: 'Luxerram',
  publisher: 'Luxerram',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://luxerram.com'),
  openGraph: {
    title: 'LUXERRAM — Yaratıcılık Lüksle Buluşuyor',
    description: 'Ultra-lüks kreatif ajans. Premium marka kimliği, sosyal medya üretimi ve stratejik danışmanlık.',
    url: '/',
    siteName: 'Luxerram',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Luxerram Creative Agency',
      },
    ],
    locale: 'tr_TR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LUXERRAM — Yaratıcılık Lüksle Buluşuyor',
    description: 'Ultra-lüks kreatif ajans. Premium marka kimliği ve stratejik danışmanlık.',
    images: ['/og-image.jpg'],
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
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="tr" className={`${playfair.variable} ${inter.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Luxerram',
              url: process.env.NEXT_PUBLIC_SITE_URL || 'https://luxerram.com',
              logo: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://luxerram.com'}/logo-black.svg`,
              description: 'Ultra-lüks kreatif ajans. Premium marka kimliği, sosyal medya üretimi ve stratejik danışmanlık.',
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Ankara',
                addressCountry: 'TR',
              },
              contactPoint: {
                '@type': 'ContactPoint',
                email: 'info@luxerram.com',
                contactType: 'Customer Service',
              },
            }),
          }}
        />
      </head>
      <body className={`${inter.className} antialiased bg-luxury-white text-luxury-black`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}

