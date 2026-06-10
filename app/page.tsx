import Image from 'next/image'
import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { MapPin, Star, ArrowRight, Mail } from 'lucide-react'

const stats = [
  {
    icon: (
      <svg viewBox="0 0 40 40" className="size-10" fill="none">
        <circle cx="20" cy="20" r="18" stroke="oklch(0.72 0.12 65)" strokeWidth="1.5"/>
        <text x="20" y="17" textAnchor="middle" fill="oklch(0.72 0.12 65)" fontSize="11" fontWeight="bold" fontFamily="serif">50</text>
        <path d="M10 22 L30 22" stroke="oklch(0.72 0.12 65)" strokeWidth="0.8"/>
        <text x="20" y="30" textAnchor="middle" fill="oklch(0.72 0.12 65)" fontSize="5" fontFamily="serif">YEARS</text>
      </svg>
    ),
    value: '50+',
    label: 'YEARS OF EXCELLENCE',
    sub: 'Serving families since 1975',
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" className="size-10" fill="none">
        <circle cx="14" cy="13" r="5" stroke="oklch(0.72 0.12 65)" strokeWidth="1.5"/>
        <circle cx="26" cy="13" r="5" stroke="oklch(0.72 0.12 65)" strokeWidth="1.5"/>
        <path d="M5 33 C5 25 23 25 23 33" stroke="oklch(0.72 0.12 65)" strokeWidth="1.5" fill="none"/>
        <path d="M20 33 C20 25 35 25 35 33" stroke="oklch(0.72 0.12 65)" strokeWidth="1.5" fill="none"/>
      </svg>
    ),
    value: '10,000+',
    label: 'HAPPY FAMILIES',
    sub: 'Trusted by generations',
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" className="size-10" fill="none">
        <polygon points="20,4 23,14 34,14 26,21 29,32 20,26 11,32 14,21 6,14 17,14" stroke="oklch(0.72 0.12 65)" strokeWidth="1.5" fill="none"/>
      </svg>
    ),
    value: 'PREMIUM',
    label: 'QUALITY ASSURED',
    sub: 'Authentic silk & fabrics',
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" className="size-10" fill="none">
        <path d="M20 6 L32 14 L32 28 L20 36 L8 28 L8 14 Z" stroke="oklch(0.72 0.12 65)" strokeWidth="1.5" fill="none"/>
        <circle cx="20" cy="21" r="5" stroke="oklch(0.72 0.12 65)" strokeWidth="1.5"/>
      </svg>
    ),
    value: 'FAMILY OWNED',
    label: '& OPERATED',
    sub: 'Personal touch in every service',
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" className="size-10" fill="none">
        <rect x="4" y="13" width="32" height="20" rx="2" stroke="oklch(0.72 0.12 65)" strokeWidth="1.5" fill="none"/>
        <path d="M13 13 L13 9 L27 9 L27 13" stroke="oklch(0.72 0.12 65)" strokeWidth="1.5"/>
        <path d="M4 21 L36 21" stroke="oklch(0.72 0.12 65)" strokeWidth="0.8" strokeDasharray="2 2"/>
      </svg>
    ),
    value: 'CENTRALISED',
    label: 'AC SHOWROOM',
    sub: 'Ample car parking',
  },
]

const collections = [
  { name: 'WEDDING\nCOLLECTION', image: '/images/collection-wedding.png', href: '/collections/wedding' },
  { name: 'SAREES\nCOLLECTION', image: '/images/collection-sarees.png', href: '/collections/sarees' },
  { name: 'ETHNIC WEAR\nCOLLECTION', image: '/images/collection-ethnic.png', href: '/collections/ethnic-wear' },
  { name: "WOMEN'S WEAR\nCOLLECTION", image: '/images/collection-womens.png', href: '/collections/womens-wear' },
  { name: "MEN'S WEAR\nCOLLECTION", image: '/images/collection-mens.png', href: '/collections/mens-wear' },
  { name: 'KIDS WEAR\nCOLLECTION', image: '/images/collection-kids.png', href: '/collections/kids-wear' },
]

const testimonials = [
  {
    text: 'Our family has been shopping at Prabhath Silks for generations. The quality and service are absolutely exceptional!',
    author: '– Lakshmi S., Moodbidri',
    rating: 5,
  },
  {
    text: 'The best wedding collection in Moodbidri. Variety, quality and designs are simply unmatched.',
    author: '– Ramesh B., Udupi',
    rating: 5,
  },
  {
    text: 'Excellent collection, reasonable prices and very friendly staff. Highly recommend!',
    author: '– Kavitha P., Kundapura',
    rating: 5,
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">

        {/* Hero */}
        <section className="relative bg-[oklch(0.97_0.02_75)] overflow-hidden">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 min-h-[560px]">
            <div className="flex flex-col justify-center px-6 lg:px-14 py-16 z-10">
              <div className="text-[oklch(0.72_0.12_65)] font-heading italic text-2xl mb-1">Celebrating</div>
              <h1 className="font-heading text-[oklch(0.18_0.05_14)]">
                <span className="block text-7xl md:text-8xl font-bold leading-none" style={{ color: 'oklch(0.72 0.12 65)' }}>
                  50 YEARS
                </span>
                <span className="block text-2xl md:text-3xl font-semibold tracking-widest mt-1">
                  OF ELEGANCE &amp; TRUST
                </span>
                <span className="block mt-2 text-sm font-medium tracking-widest border-t border-b py-1" style={{ borderColor: 'oklch(0.72 0.12 65)' }}>
                  — SINCE 1975 —
                </span>
              </h1>
              <p className="mt-4 text-sm leading-relaxed max-w-sm" style={{ color: 'oklch(0.45 0.05 14)' }}>
                From grand weddings to joyful festivals, we bring you outfits that turn moments into cherished memories.
              </p>
              <div className="flex flex-wrap gap-3 mt-6">
                <Link href="/collections" className="flex items-center gap-2 px-5 py-2.5 rounded text-sm font-semibold text-[oklch(0.98_0.015_75)] transition-colors" style={{ backgroundColor: 'oklch(0.33 0.11 14)' }}>
                  EXPLORE COLLECTIONS <ArrowRight className="size-4" />
                </Link>
                <Link href="/contact" className="flex items-center gap-2 px-5 py-2.5 rounded text-sm font-semibold border transition-colors" style={{ borderColor: 'oklch(0.33 0.11 14)', color: 'oklch(0.33 0.11 14)' }}>
                  <MapPin className="size-4" /> VISIT SHOWROOM
                </Link>
                <a href="https://wa.me/919845366475" className="flex items-center gap-2 px-5 py-2.5 rounded text-sm font-semibold text-white transition-colors" style={{ backgroundColor: '#25D366' }}>
                  <svg className="size-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                  WHATSAPP US
                </a>
              </div>
            </div>
            <div className="relative hidden lg:block">
              <Image src="/images/hero-saree.png" alt="Beautiful woman in Prabhath Silks silk saree" fill className="object-cover object-top" priority />
            </div>
          </div>
        </section>

        {/* Stats Bar */}
        <section className="bg-white shadow-sm border-y" style={{ borderColor: 'oklch(0.88 0.025 75)' }}>
          <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col items-center text-center gap-2">
                  <div>{stat.icon}</div>
                  <div>
                    <div className="font-heading font-bold text-base leading-tight" style={{ color: 'oklch(0.33 0.11 14)' }}>{stat.value}</div>
                    <div className="font-bold text-xs tracking-wide" style={{ color: 'oklch(0.33 0.11 14)' }}>{stat.label}</div>
                    <div className="text-xs mt-0.5" style={{ color: 'oklch(0.55 0.04 14)' }}>{stat.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Collections */}
        <section className="py-14" style={{ backgroundColor: 'oklch(0.98 0.015 75)' }}>
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-10">
              <p className="text-xs tracking-[0.3em] font-semibold uppercase mb-2" style={{ color: 'oklch(0.72 0.12 65)' }}>OUR COLLECTIONS</p>
              <h2 className="font-heading text-3xl md:text-4xl font-bold" style={{ color: 'oklch(0.18 0.05 14)' }}>
                Handpicked For Every Occasion
              </h2>
              <div className="flex items-center justify-center gap-2 mt-3">
                <div className="h-px w-16" style={{ backgroundColor: 'oklch(0.72 0.12 65)' }}></div>
                <span style={{ color: 'oklch(0.72 0.12 65)' }}>✦</span>
                <div className="h-px w-16" style={{ backgroundColor: 'oklch(0.72 0.12 65)' }}></div>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {collections.map((col, i) => (
                <Link key={col.name} href={col.href} className="group flex flex-col bg-white rounded overflow-hidden shadow-sm hover:shadow-md transition-shadow border" style={{ borderColor: 'oklch(0.88 0.025 75)' }}>
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <Image src={col.image} alt={col.name.replace('\n', ' ')} fill sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 17vw" loading={i < 2 ? 'eager' : 'lazy'} className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-3 text-center border-t" style={{ borderColor: 'oklch(0.88 0.025 75)' }}>
                    <div className="font-heading font-bold text-xs tracking-wider whitespace-pre-line leading-tight" style={{ color: 'oklch(0.33 0.11 14)' }}>{col.name}</div>
                    <div className="text-xs mt-1" style={{ color: 'oklch(0.72 0.12 65)' }}>Explore &rsaquo;</div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Feature banners */}
            <div className="grid grid-cols-1 md:grid-cols-3 mt-6 rounded overflow-hidden border" style={{ borderColor: 'oklch(0.88 0.025 75)' }}>
              <div className="p-6 flex items-center gap-4" style={{ backgroundColor: 'oklch(0.96 0.03 70)', borderRight: '1px solid oklch(0.88 0.025 75)' }}>
                <div className="size-12 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: 'oklch(0.72 0.12 65)' }}>
                  <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="white" strokeWidth="1.5"><path d="M12 3l2 6h6l-5 4 2 6-5-4-5 4 2-6-5-4h6z"/></svg>
                </div>
                <div>
                  <div className="font-heading font-bold text-sm" style={{ color: 'oklch(0.33 0.11 14)' }}>EXCLUSIVE DESIGNS</div>
                  <div className="text-xs mt-0.5" style={{ color: 'oklch(0.45 0.05 14)' }}>For Weddings, Festivals &amp; Special Moments</div>
                </div>
              </div>
              <div className="p-6 flex items-center gap-4" style={{ backgroundColor: 'oklch(0.33 0.11 14)', borderRight: '1px solid oklch(0.28 0.1 14)' }}>
                <div className="size-12 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: 'oklch(0.72 0.12 65)' }}>
                  <svg viewBox="0 0 24 24" className="size-6" fill="none" strokeWidth="1.5" stroke="oklch(0.22 0.08 14)"><rect x="3" y="6" width="18" height="14" rx="1"/><path d="M8 6V4a1 1 0 011-1h6a1 1 0 011 1v2"/></svg>
                </div>
                <div>
                  <div className="font-heading font-bold text-sm" style={{ color: 'oklch(0.72 0.12 65)' }}>AUTHENTIC SILKS</div>
                  <div className="text-xs mt-0.5" style={{ color: 'oklch(0.85 0.03 75)' }}>Exquisite Collection of Pure Silks &amp; Fabrics</div>
                </div>
              </div>
              <div className="p-6 flex items-center gap-4" style={{ backgroundColor: 'oklch(0.96 0.03 70)' }}>
                <div className="size-12 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: 'oklch(0.72 0.12 65)' }}>
                  <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="white" strokeWidth="1.5"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
                </div>
                <div>
                  <div className="font-heading font-bold text-sm" style={{ color: 'oklch(0.33 0.11 14)' }}>PERFECT FOR EVERY OCCASION</div>
                  <div className="text-xs mt-0.5" style={{ color: 'oklch(0.45 0.05 14)' }}>Weddings, Festivals, Parties &amp; Everyday Elegance</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Store Story */}
        <section className="py-14 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div className="relative rounded overflow-hidden aspect-video">
                <Image src="/images/store-exterior.png" alt="Prabhath Silks store exterior" fill className="object-cover" />
              </div>
              <div>
                <p className="text-xs tracking-[0.3em] font-semibold uppercase mb-2" style={{ color: 'oklch(0.72 0.12 65)' }}>SINCE 1975</p>
                <h2 className="font-heading text-3xl font-bold mb-4" style={{ color: 'oklch(0.18 0.05 14)' }}>
                  Moodbidri&apos;s Most Trusted<br />Family Fashion Destination
                </h2>
                <p className="leading-relaxed mb-3 text-sm" style={{ color: 'oklch(0.45 0.05 14)' }}>
                  For nearly five decades, Prabhath Silks has been a part of beautiful celebrations and cherished memories.
                </p>
                <p className="leading-relaxed mb-4 text-sm" style={{ color: 'oklch(0.45 0.05 14)' }}>
                  Thank you for making us a part of your family.
                </p>
                <p className="font-heading italic text-lg" style={{ color: 'oklch(0.72 0.12 65)' }}>– Prabhath Silks Family</p>
                <div className="flex items-center gap-6 mt-6">
                  <div className="text-center">
                    <div className="font-heading font-bold text-5xl leading-none" style={{ color: 'oklch(0.72 0.12 65)' }}>50</div>
                    <div className="font-heading font-bold text-xs tracking-wider mt-1" style={{ color: 'oklch(0.33 0.11 14)' }}>YEARS</div>
                    <div className="text-xs mt-0.5" style={{ color: 'oklch(0.55 0.04 14)' }}>OF TRUST &amp; TRADITION</div>
                  </div>
                  <div className="w-px h-16" style={{ backgroundColor: 'oklch(0.88 0.025 75)' }}></div>
                  <Link href="/50-years-journey" className="flex items-center gap-2 px-5 py-2.5 rounded text-sm font-semibold text-[oklch(0.98_0.015_75)] transition-colors" style={{ backgroundColor: 'oklch(0.33 0.11 14)' }}>
                    EXPLORE OUR JOURNEY <ArrowRight className="size-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-14" style={{ backgroundColor: 'oklch(0.98 0.015 75)' }}>
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-10">
              <h2 className="font-heading text-2xl font-bold uppercase tracking-widest" style={{ color: 'oklch(0.18 0.05 14)' }}>
                WHAT OUR CUSTOMERS SAY
              </h2>
              <div className="flex items-center justify-center gap-2 mt-3">
                <div className="h-px w-16" style={{ backgroundColor: 'oklch(0.72 0.12 65)' }}></div>
                <span style={{ color: 'oklch(0.72 0.12 65)' }}>✦</span>
                <div className="h-px w-16" style={{ backgroundColor: 'oklch(0.72 0.12 65)' }}></div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((t, i) => (
                <div key={i} className="bg-white rounded-lg p-6 shadow-sm border" style={{ borderColor: 'oklch(0.88 0.025 75)' }}>
                  <div className="text-4xl font-heading leading-none mb-2" style={{ color: 'oklch(0.72 0.12 65)' }}>&ldquo;&ldquo;</div>
                  <div className="flex gap-0.5 mb-3">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} className="size-3.5" style={{ fill: 'oklch(0.72 0.12 65)', color: 'oklch(0.72 0.12 65)' }} />
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed italic mb-4" style={{ color: 'oklch(0.45 0.05 14)' }}>{t.text}</p>
                  <p className="text-xs font-semibold" style={{ color: 'oklch(0.33 0.11 14)' }}>{t.author}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quote Banner */}
        <section className="py-12" style={{ backgroundColor: 'oklch(0.33 0.11 14)' }}>
          <div className="max-w-4xl mx-auto px-4 text-center">
            <div className="text-5xl font-heading leading-none mb-4" style={{ color: 'oklch(0.72 0.12 65)' }}>&ldquo;&ldquo;</div>
            <p className="font-heading text-xl md:text-2xl font-medium text-balance" style={{ color: 'oklch(0.98 0.015 75)' }}>
              From grand weddings to joyful festivals, we bring you outfits that turn moments into cherished memories.
            </p>
            <div className="text-5xl font-heading leading-none mt-4" style={{ color: 'oklch(0.72 0.12 65)' }}>&rdquo;&rdquo;</div>
            <div className="flex items-center justify-center gap-2 mt-4">
              <div className="h-px w-16" style={{ backgroundColor: 'oklch(0.72 0.12 65)' }}></div>
              <span style={{ color: 'oklch(0.72 0.12 65)' }}>✦</span>
              <div className="h-px w-16" style={{ backgroundColor: 'oklch(0.72 0.12 65)' }}></div>
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="py-8" style={{ backgroundColor: 'oklch(0.22 0.08 14)' }}>
          <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Mail className="size-6" style={{ color: 'oklch(0.72 0.12 65)' }} />
              <p className="font-heading text-base font-medium" style={{ color: 'oklch(0.98 0.015 75)' }}>
                Stay Updated With Our Latest Collections &amp; Offers
              </p>
            </div>
            <form className="flex gap-2 w-full md:w-auto">
              <input type="email" placeholder="Enter your email address" className="flex-1 md:w-72 px-4 py-2.5 rounded text-sm focus:outline-none focus:ring-2" style={{ backgroundColor: 'oklch(0.98 0.015 75)', color: 'oklch(0.18 0.05 14)', '--tw-ring-color': 'oklch(0.72 0.12 65)' } as React.CSSProperties} />
              <button type="submit" className="px-5 py-2.5 rounded text-sm font-bold whitespace-nowrap transition-colors" style={{ backgroundColor: 'oklch(0.72 0.12 65)', color: 'oklch(0.18 0.05 14)' }}>
                SUBSCRIBE
              </button>
            </form>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  )
}
