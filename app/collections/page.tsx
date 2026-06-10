import Image from 'next/image'
import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ArrowRight } from 'lucide-react'

const mainCollections = [
  {
    name: 'WEDDING COLLECTION',
    sub: 'For your grand moments',
    image: '/images/collection-wedding.png',
    href: '/collections/wedding',
    icon: (
      <svg viewBox="0 0 32 32" className="size-5" fill="none">
        <circle cx="12" cy="10" r="4" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="20" cy="10" r="4" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M4 28 C4 20 28 20 28 28" stroke="currentColor" strokeWidth="1.5" fill="none"/>
      </svg>
    ),
  },
  {
    name: 'SAREES COLLECTION',
    sub: 'Timeless elegance in every drape',
    image: '/images/collection-sarees.png',
    href: '/collections/sarees',
    icon: (
      <svg viewBox="0 0 32 32" className="size-5" fill="none">
        <path d="M8 4 L8 28 C8 28 16 22 24 28 L24 4 C24 4 16 10 8 4Z" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
  },
  {
    name: 'ETHNIC WEAR COLLECTION',
    sub: 'Tradition meets modern style',
    image: '/images/collection-ethnic.png',
    href: '/collections/ethnic-wear',
    icon: (
      <svg viewBox="0 0 32 32" className="size-5" fill="none">
        <path d="M16 4 L20 10 L28 10 L22 15 L24 23 L16 18 L8 23 L10 15 L4 10 L12 10 Z" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
  },
  {
    name: "WOMEN'S WEAR COLLECTION",
    sub: 'Style that suits every you',
    image: '/images/collection-womens.png',
    href: '/collections/womens-wear',
    icon: (
      <svg viewBox="0 0 32 32" className="size-5" fill="none">
        <circle cx="16" cy="10" r="5" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M6 30 C6 22 26 22 26 30" stroke="currentColor" strokeWidth="1.5" fill="none"/>
      </svg>
    ),
  },
  {
    name: "MEN'S WEAR COLLECTION",
    sub: 'Classy looks for every occasion',
    image: '/images/collection-mens.png',
    href: '/collections/mens-wear',
    icon: (
      <svg viewBox="0 0 32 32" className="size-5" fill="none">
        <rect x="8" y="6" width="16" height="20" rx="2" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M12 6 L12 12 L16 10 L20 12 L20 6" stroke="currentColor" strokeWidth="1.2"/>
      </svg>
    ),
  },
  {
    name: 'KIDS WEAR COLLECTION',
    sub: 'Adorable outfits for little stars',
    image: '/images/collection-kids.png',
    href: '/collections/kids-wear',
    icon: (
      <svg viewBox="0 0 32 32" className="size-5" fill="none">
        <circle cx="16" cy="9" r="4" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M8 28 L10 18 L16 22 L22 18 L24 28" stroke="currentColor" strokeWidth="1.5" fill="none"/>
      </svg>
    ),
  },
]

const specialCollections = [
  {
    name: 'NEW ARRIVALS',
    sub: 'Fresh styles just for you',
    bg: 'oklch(0.94 0.04 70)',
    textColor: 'oklch(0.33 0.11 14)',
    image: '/images/silk-fabrics.png',
    cta: 'SHOP NOW',
  },
  {
    name: 'PURE SILK COLLECTION',
    sub: '100% Authentic Silk & Fabrics',
    bg: 'oklch(0.30 0.08 200)',
    textColor: 'oklch(0.98 0.015 75)',
    accent: 'oklch(0.72 0.12 65)',
    image: '/images/occasion-sarees.png',
    cta: 'SHOP NOW',
  },
  {
    name: 'FESTIVE COLLECTION',
    sub: 'Celebrate every festival in style',
    bg: 'oklch(0.75 0.15 290)',
    textColor: 'oklch(0.98 0.015 75)',
    image: '/images/collection-wedding.png',
    cta: 'SHOP NOW',
  },
  {
    name: 'GIFTING COLLECTION',
    sub: 'Perfect gifts for your loved ones',
    bg: 'oklch(0.95 0.025 75)',
    textColor: 'oklch(0.33 0.11 14)',
    image: '/images/collection-womens.png',
    cta: 'SHOP NOW',
  },
]

const features = [
  { label: 'AUTHENTIC SILKS', sub: '100% Original' },
  { label: 'LATEST TRENDS', sub: 'Handpicked Styles' },
  { label: 'BEST PRICES GUARANTEED', sub: 'Value for Money' },
  { label: 'EASY EXCHANGE', sub: 'Hassle Free' },
  { label: 'SAFE & SECURE SHOPPING', sub: 'Reliable & Trusted' },
]

export default function CollectionsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">

        {/* Hero Banner */}
        <section className="relative min-h-[320px] overflow-hidden" style={{ backgroundColor: 'oklch(0.22 0.08 14)' }}>
          <div className="absolute inset-0 opacity-20">
            <Image src="/images/occasion-sarees.png" alt="" fill className="object-cover" aria-hidden="true" />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 flex flex-col items-start justify-center min-h-[320px]">
            <p className="font-heading italic text-2xl mb-1" style={{ color: 'oklch(0.72 0.12 65)' }}>Our</p>
            <h1 className="font-heading font-bold text-6xl md:text-7xl uppercase tracking-tight" style={{ color: 'oklch(0.72 0.12 65)' }}>
              COLLECTIONS
            </h1>
            <div className="h-px w-24 my-4" style={{ backgroundColor: 'oklch(0.72 0.12 65)' }}></div>
            <p className="text-base max-w-md leading-relaxed" style={{ color: 'oklch(0.85 0.025 75)' }}>
              Handpicked for every occasion, woven with authenticity &amp; love.
            </p>
          </div>
        </section>

        {/* Explore Collections */}
        <section className="py-14" style={{ backgroundColor: 'oklch(0.98 0.015 75)' }}>
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-10">
              <h2 className="font-heading font-bold text-xl tracking-widest uppercase" style={{ color: 'oklch(0.33 0.11 14)' }}>
                EXPLORE OUR EXCLUSIVE COLLECTIONS
              </h2>
              <div className="flex items-center justify-center gap-3 mt-3">
                <div className="h-px w-12" style={{ backgroundColor: 'oklch(0.72 0.12 65)' }}></div>
                <span className="text-xs" style={{ color: 'oklch(0.55 0.04 14)' }}>From timeless silk sarees to trendy ethnic wear – everything for the entire family.</span>
                <div className="h-px w-12" style={{ backgroundColor: 'oklch(0.72 0.12 65)' }}></div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {mainCollections.map((col) => (
                <div key={col.name} className="group flex flex-col bg-white rounded-lg overflow-hidden shadow-sm border hover:shadow-md transition-shadow" style={{ borderColor: 'oklch(0.88 0.025 75)' }}>
                  <div className="relative overflow-hidden" style={{ aspectRatio: '3/4' }}>
                    <Image src={col.image} alt={col.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    {/* Icon badge */}
                    <div className="absolute bottom-2 left-1/2 -translate-x-1/2 size-10 rounded-full flex items-center justify-center" style={{ backgroundColor: 'oklch(0.33 0.11 14)', color: 'oklch(0.72 0.12 65)' }}>
                      {col.icon}
                    </div>
                  </div>
                  <div className="p-3 flex flex-col items-center text-center gap-1">
                    <p className="font-heading font-bold text-xs tracking-wider leading-snug" style={{ color: 'oklch(0.33 0.11 14)' }}>{col.name}</p>
                    <p className="text-xs" style={{ color: 'oklch(0.55 0.04 14)' }}>{col.sub}</p>
                    <Link
                      href={col.href}
                      className="mt-2 px-3 py-1.5 rounded text-xs font-bold tracking-wide transition-colors flex items-center gap-1"
                      style={{ backgroundColor: 'oklch(0.33 0.11 14)', color: 'oklch(0.98 0.015 75)' }}
                    >
                      EXPLORE NOW <ArrowRight className="size-3" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Special Collections */}
        <section className="pb-14" style={{ backgroundColor: 'oklch(0.98 0.015 75)' }}>
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {specialCollections.map((col) => (
                <div
                  key={col.name}
                  className="relative rounded-lg overflow-hidden group cursor-pointer"
                  style={{ backgroundColor: col.bg, minHeight: '200px' }}
                >
                  <div className="absolute inset-0 opacity-25">
                    <Image src={col.image} alt="" fill className="object-cover" aria-hidden="true" />
                  </div>
                  <div className="relative z-10 p-5 flex flex-col justify-between h-full min-h-[200px]">
                    <div>
                      <p className="font-heading font-bold text-sm leading-tight" style={{ color: col.accent ?? col.textColor }}>{col.name}</p>
                      <p className="text-xs mt-1 leading-relaxed" style={{ color: col.textColor, opacity: 0.85 }}>{col.sub}</p>
                    </div>
                    <button
                      className="mt-4 self-start px-4 py-1.5 rounded text-xs font-bold tracking-wide flex items-center gap-1 transition-opacity hover:opacity-90"
                      style={{ backgroundColor: 'oklch(0.33 0.11 14)', color: 'oklch(0.98 0.015 75)' }}
                    >
                      {col.cta} <ArrowRight className="size-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Strip */}
        <section className="py-8 bg-white border-y" style={{ borderColor: 'oklch(0.88 0.025 75)' }}>
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {features.map((f, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="size-10 rounded-full flex items-center justify-center shrink-0" style={{ border: '1.5px solid oklch(0.72 0.12 65)' }}>
                    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="oklch(0.72 0.12 65)" strokeWidth="1.5">
                      <path d="M12 3l2 6h6l-5 4 2 6-5-4-5 4 2-6-5-4h6z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="font-heading font-bold text-xs leading-tight" style={{ color: 'oklch(0.33 0.11 14)' }}>{f.label}</p>
                    <p className="text-xs" style={{ color: 'oklch(0.55 0.04 14)' }}>{f.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Assistance Banner */}
        <section className="relative py-14 overflow-hidden" style={{ backgroundColor: 'oklch(0.33 0.11 14)' }}>
          <div className="absolute left-0 top-0 h-full w-48 opacity-20">
            <Image src="/images/collection-wedding.png" alt="" fill className="object-cover object-right" aria-hidden="true" />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="font-heading text-xl font-bold mb-1" style={{ color: 'oklch(0.98 0.015 75)' }}>
                Can&apos;t find what you&apos;re looking for?
              </h2>
              <p className="text-sm" style={{ color: 'oklch(0.80 0.03 75)' }}>
                Our experts are here to help you choose the perfect outfit.
              </p>
            </div>
            <a
              href="https://wa.me/919845366475"
              className="flex items-center gap-2 px-6 py-3 rounded font-bold text-sm whitespace-nowrap transition-opacity hover:opacity-90"
              style={{ backgroundColor: 'oklch(0.72 0.12 65)', color: 'oklch(0.18 0.05 14)' }}
            >
              <svg className="size-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
              GET PERSONAL ASSISTANCE
            </a>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  )
}
