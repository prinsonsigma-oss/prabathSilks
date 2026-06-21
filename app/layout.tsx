import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Poppins } from 'next/font/google'
import './globals.css'


const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-poppins',
})

export const metadata: Metadata = {
  title: 'Prabhath Silks Moodbidri – 50 Years of Trust & Tradition Since 1975',
  description:
    'Prabhath Silks, Moodbidri – Coastal Karnataka\'s most trusted family fashion destination since 1975. Authentic silk sarees, wedding collections, ethnic wear & more. Visit our centralised AC showroom.',
  keywords: [
    'Prabhath Silks',
    'Moodbidri',
    'silk sarees',
    'wedding collection',
    'ethnic wear',
    'Karnataka silk',
    'traditional clothing',
  ],
  openGraph: {
    title: 'Prabhath Silks Moodbidri – 50 Years of Trust & Tradition',
    description:
      'Authentic silk collections, premium fabrics, and heartfelt service since 1975.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#7B1C2E',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${poppins.variable} bg-background`}
      style={
        {
          '--font-heading': `var(--font-poppins)`,
          '--font-sans': `var(--font-poppins), 'Inter', sans-serif`,
        } as React.CSSProperties
      }
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
