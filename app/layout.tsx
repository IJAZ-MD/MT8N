import React from "react"
import type { Metadata, Viewport } from 'next'
import { Instrument_Sans, Instrument_Serif, Bodoni_Moda } from 'next/font/google'
import { CookieConsentManager } from '@/components/legal/cookie-consent'
import { ConsentScripts } from '@/components/legal/consent-scripts'
import { site } from '@/lib/site'
import './globals.css'

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: '--font-instrument'
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: '--font-instrument-serif'
});

const brandFont = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["700"],
  style: ["italic"],
  variable: '--font-bodoni'
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: 'MT8N Automations | Websites, SEO, Booking Systems & AI Receptionists',
  description:
    'MT8N Automations is a digital growth agency helping businesses grow online with custom websites, SEO optimization, 24/7 booking systems and AI receptionists.',
  generator: 'v0.app',
  openGraph: {
    title: 'MT8N Automations | We Help Businesses Grow Online',
    description:
      'Custom websites, SEO, 24/7 booking systems and AI receptionists that answer every call.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#fafafa',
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
      <body className={`${instrumentSans.variable} ${instrumentSerif.variable} ${brandFont.variable} font-sans antialiased`}>
        {children}
        <CookieConsentManager />
        <ConsentScripts />
      </body>
    </html>
  )
}
