import Image from 'next/image'
import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ArrowRight, Eye, Target } from 'lucide-react'

const stats = [
  {
    icon: (
      <svg viewBox="0 0 40 40" className="size-20" fill="none">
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
      <svg viewBox="0 0 40 40" className="size-20" fill="none">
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
      <svg viewBox="0 0 40 40" className="size-20" fill="none">
        <polygon points="20,4 23,14 34,14 26,21 29,32 20,26 11,32 14,21 6,14 17,14" stroke="oklch(0.72 0.12 65)" strokeWidth="1.5" fill="none"/>
      </svg>
    ),
    value: 'PREMIUM',
    label: 'QUALITY ASSURED',
    sub: 'Authentic silk & fabrics',
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" className="size-20" fill="none">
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
      <svg viewBox="0 0 40 40" className="size-20" fill="none">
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


const whyUs = [
  {
    icon: (
      <svg viewBox="0 0 40 40" className="size-9" fill="none">
        <circle cx="20" cy="20" r="17" stroke="oklch(0.33 0.11 14)" strokeWidth="1.5"/>
        <path d="M13 20l5 5 9-10" stroke="oklch(0.33 0.11 14)" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    title: 'AUTHENTIC COLLECTIONS',
    sub: 'Wide range of authentic silks & fabrics',
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" className="size-9" fill="none">
        <polygon points="20,4 23,14 34,14 26,21 29,32 20,26 11,32 14,21 6,14 17,14" stroke="oklch(0.33 0.11 14)" strokeWidth="1.5" fill="none"/>
      </svg>
    ),
    title: 'PREMIUM QUALITY',
    sub: 'Carefully selected for the finest quality',
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" className="size-9" fill="none">
        <circle cx="20" cy="16" r="7" stroke="oklch(0.33 0.11 14)" strokeWidth="1.5"/>
        <path d="M8 36 C8 27 32 27 32 36" stroke="oklch(0.33 0.11 14)" strokeWidth="1.5" fill="none"/>
      </svg>
    ),
    title: 'EXPERIENCED STAFF',
    sub: 'Friendly & helpful service always',
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" className="size-9" fill="none">
        <rect x="4" y="8" width="32" height="22" rx="2" stroke="oklch(0.33 0.11 14)" strokeWidth="1.5" fill="none"/>
        <path d="M4 16 L36 16" stroke="oklch(0.33 0.11 14)" strokeWidth="1"/>
      </svg>
    ),
    title: 'FAMILY FRIENDLY SHOPPING',
    sub: 'Comfortable and joyful shopping experience',
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" className="size-9" fill="none">
        <path d="M20 4 L8 10 L8 22 C8 30 14 36 20 38 C26 36 32 30 32 22 L32 10 Z" stroke="oklch(0.33 0.11 14)" strokeWidth="1.5" fill="none"/>
        <path d="M14 20l4 4 8-8" stroke="oklch(0.33 0.11 14)" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: 'TRUSTED SINCE 1975',
    sub: 'A name families have relied on for decades',
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" className="size-9" fill="none">
        <rect x="4" y="13" width="32" height="20" rx="2" stroke="oklch(0.33 0.11 14)" strokeWidth="1.5" fill="none"/>
        <path d="M13 13 L13 9 L27 9 L27 13" stroke="oklch(0.33 0.11 14)" strokeWidth="1.5"/>
        <circle cx="28" cy="30" r="5" stroke="oklch(0.33 0.11 14)" strokeWidth="1.2"/>
        <path d="M26 30l1.5 1.5 2.5-2.5" stroke="oklch(0.33 0.11 14)" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ),
    title: 'CONVENIENT FACILITIES',
    sub: 'Centralised AC showroom & ample parking',
  },
]

const galleryImages = [
  { src: '/images/authetic.png', label: 'Authentic Silk Collections' },
  { src: '/images/AC.png', label: 'Spacious AC Showroom' },
  { src: '/images/occasion.png', label: 'Everything For Every Occasion' },
  { src: '/images/families.png', label: 'Generations Of Happy Families' },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">

        {/* Hero */}
        <section
  className="relative overflow-hidden min-h-[520px] sm:min-h-[600px] flex items-center"
  style={{ backgroundColor: 'oklch(0.98 0.015 75)' }}
>
  {/* Background Image */}
  <Image
    src="/images/aboutus.png"
    alt="About Us"
    fill
    priority
    className="object-cover object-[center_22%] opacity-50 md:opacity-100"
  />

  {/* Content Overlay */}
  <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-14">
    <div className="max-w-sm sm:max-w-xl md:max-w-xl">

      {/* Tag */}
      <p
        className="
          text-xs sm:text-sm tracking-[0.25em] sm:tracking-[0.3em]
          font-semibold uppercase mb-2 sm:mb-3
          text-[oklch(0.72_0.12_65)sm:text-[oklch(0.72_0.12_65)]
        "
      >
        ABOUT US
      </p>

      {/* Heading */}
      <h1
        className="
          font-heading font-bold mb-3 sm:mb-4 leading-snug sm:leading-tight
          text-2xl sm:text-4xl md:text-5xl
          text-[oklch(0.33_0.11_14) sm:text-[oklch(0.33_0.11_14)]
        "
      >
        A Legacy Woven With Trust & Tradition
      </h1>

      {/* Paragraph 1 */}
      <p
        className="
          text-xs sm:text-base leading-snug sm:leading-relaxed mb-2 sm:mb-3
          text-black sm:text-[oklch(0.45_0.05_14)]
        "
      >
        For nearly five decades, Prabhath Silks has been more than just a store
        – it has been a part of celebrations, traditions and beautiful memories.
      </p>

      {/* Paragraph 2 */}
      <p
        className="
          text-xs sm:text-base leading-snug sm:leading-relaxed mb-4 sm:mb-6
          text-yellow sm:text-[oklch(0.45_0.05_14)]
        "
      >
        Since 1975, we have proudly served generations of families in Moodbidri
        and beyond with authentic silk collections, premium fabrics and heartfelt service.
      </p>

      {/* Button */}
      <Link
        href="/50-years-journey"
        className="
          inline-flex items-center gap-2 font-semibold rounded
          px-4 py-2 sm:px-5 sm:py-2.5
          text-xs sm:text-sm
          text-white
        "
        style={{ backgroundColor: 'oklch(0.33 0.11 14)' }}
      >
        OUR JOURNEY <ArrowRight className="size-3 sm:size-4" />
      </Link>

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

        {/* Vision & Mission */}
       <section className="relative overflow-hidden min-h-[500px] flex items-center bg-white">

  <Image
    src="/images/mission.png"
    alt="Vision and Mission"
    fill
    priority
    className="object-cover object-right-top opacity-50 md:opacity-100"
  />

  <div className="relative z-10 max-w-7xl mx-auto w-full px-6 lg:px-14">
    <div className="max-w-xl flex flex-col gap-8">

      {/* VISION */}
      <div className="flex gap-4 items-start">

        <div
          className="size-14 rounded flex items-center justify-center shrink-0 bg-[oklch(0.96_0.03_70)]"
        >
          <Eye
            className="size-10 text-black md:text-[oklch(0.72_0.12_65)]"
          />
        </div>

        <div>
          <h2 className="font-heading font-bold text-xl mb-2 text-black md:text-[oklch(0.18_0.05_14)]">
            OUR VISION
          </h2>

          <div className="h-px w-10 mb-3 bg-black md:bg-[oklch(0.72_0.12_65)]" />

          <p className="text-l leading-relaxed text-black md:text-[oklch(0.45_0.05_14)]">
            To be the most trusted traditional and family fashion destination
            in Coastal Karnataka.
          </p>
        </div>
      </div>

      {/* MISSION */}
      <div className="flex gap-4 items-start">

        <div
          className="size-14 rounded flex items-center justify-center shrink-0 bg-[oklch(0.96_0.03_70)]"
        >
          <Target
            className="size-10 text-black md:text-[oklch(0.72_0.12_65)]"
          />
        </div>

        <div>
          <h2 className="font-heading font-bold text-xl mb-2 text-black md:text-[oklch(0.18_0.05_14)]">
            OUR MISSION
          </h2>

          <div className="h-px w-10 mb-3 bg-black md:bg-[oklch(0.72_0.12_65)]" />

          <p className="text-l leading-relaxed text-black md:text-[oklch(0.45_0.05_14)]">
            To celebrate every occasion with clothing that carries
            authenticity, love, and timeless beauty.
          </p>
        </div>

      </div>

    </div>
  </div>
</section>

        {/* Why Shop With Us */}
        <section className="py-14" style={{ backgroundColor: 'oklch(0.98 0.015 75)' }}>
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-10">
              <h2 className="font-heading text-2xl font-bold uppercase tracking-widest" style={{ color: 'oklch(0.18 0.05 14)' }}>
                WHY SHOP WITH US?
              </h2>
              <div className="flex items-center justify-center gap-2 mt-3">
                <div className="h-px w-16" style={{ backgroundColor: 'oklch(0.72 0.12 65)' }}></div>
                <span style={{ color: 'oklch(0.72 0.12 65)' }}>✦</span>
                <div className="h-px w-16" style={{ backgroundColor: 'oklch(0.72 0.12 65)' }}></div>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {whyUs.map((item) => (
                <div key={item.title} className="flex flex-col items-center text-center gap-3">
                  <div className='size-2 mb-4'>{item.icon}</div>
                  <div>
                    <div className="font-heading font-bold text-l tracking-wider" style={{ color: 'oklch(0.33 0.11 14)' }}>{item.title}</div>
                    <div className="text-m mt-1 leading-relaxed" style={{ color: 'oklch(0.55 0.04 14)' }}>{item.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="pb-14 pt-2" style={{ backgroundColor: 'oklch(0.98 0.015 75)' }}>
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {galleryImages.map((img) => (
                <div key={img.label} className="relative overflow-hidden rounded group" style={{ aspectRatio: '4/3' }}>
                  <Image src={img.src} alt={img.label} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div
                      className="absolute inset-0 flex items-end"
                      style={{
                        background:
                          'linear-gradient(to top, rgba(61,10,24,0.8) 0%, transparent 60%)',
                      }}
                    >
                      <div
                        className="w-full px-2 py-2"
                        style={{ backgroundColor: 'oklch(0.33 0.11 14)' }}
                      >
                        <p className="text-m  text-white text-center">
                          {img.label}
                        </p>
                      </div>
                    </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quote Banner */}
        <section className="py-1" style={{ backgroundColor: 'oklch(0.33 0.11 14)' }}>
          <div className="flex items-start justify-center gap-3 max-w-4xl mx-auto">
  <span
    className="text-5xl font-heading leading-none shrink-0"
    style={{ color: 'oklch(0.72 0.12 65)' }}
  >
    &ldquo;
  </span>

  <p
    className="font-heading text-xl font-medium text-center px-2.5"
    style={{ color: 'oklch(0.98 0.015 75)' }}
  >
    From grand weddings to joyful festivals, we bring you outfits that turn moments into cherished memories.
  </p>

  <span
  className="text-5xl font-heading leading-none shrink-0 self-end"
  style={{ color: 'oklch(0.72 0.12 65)' }}
>
  &rdquo;
</span>
</div>
        </section>

      </main>
      <Footer />
    </div>
  )
}
