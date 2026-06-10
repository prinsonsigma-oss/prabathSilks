import Image from 'next/image'
import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ArrowRight } from 'lucide-react'

const timelineItems = [
  {
    year: '1975',
    title: 'The Beginning',
    desc: 'Prabhath Silks was established in Moodbidri with a vision to bring quality and authenticity to every family.',
    image: '/images/store-vintage.png',
    icon: (
      <svg viewBox="0 0 32 32" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="4" y="8" width="24" height="18" rx="2"/>
        <path d="M10 8V6a1 1 0 011-1h10a1 1 0 011 1v2"/>
      </svg>
    ),
  },
  {
    year: '1985',
    title: 'Growing Together',
    desc: 'Expanded our collections and earned the trust of thousands of families across the region.',
    image: '/images/family-shopping.png',
    icon: (
      <svg viewBox="0 0 32 32" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="11" cy="11" r="4"/>
        <circle cx="21" cy="11" r="4"/>
        <path d="M3 26 C3 19 19 19 19 26"/>
        <path d="M17 26 C17 19 29 19 29 26"/>
      </svg>
    ),
  },
  {
    year: '2000',
    title: 'A Trusted Name',
    desc: 'Became a preferred destination for weddings, festivals and every special occasion.',
    image: '/images/store-interior.png',
    icon: (
      <svg viewBox="0 0 32 32" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="16" cy="11" r="5"/>
        <path d="M5 28 C5 20 27 20 27 28"/>
        <path d="M14 28 C14 20 27 20 27 28" className="opacity-0"/>
      </svg>
    ),
  },
  {
    year: '2015',
    title: 'Modern & Better',
    desc: 'Upgraded to a modern showroom experience while staying true to our roots.',
    image: '/images/store-exterior.png',
    icon: (
      <svg viewBox="0 0 32 32" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="12" width="26" height="16" rx="2"/>
        <path d="M8 12V9a8 8 0 0116 0v3"/>
      </svg>
    ),
  },
  {
    year: '2025',
    title: 'Celebrating 50 Years',
    desc: 'Half a century of love, trust and timeless fashion. Thank you for being part of our journey.',
    image: '/images/silk-fabrics.png',
    isLast: true,
    icon: (
      <svg viewBox="0 0 32 32" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="16" cy="16" r="13"/>
        <text x="16" y="21" textAnchor="middle" fill="currentColor" fontSize="10" fontFamily="serif" fontWeight="bold" stroke="none">50</text>
      </svg>
    ),
  },
]

const memories = [
  { src: '/images/store-vintage.png', alt: 'Old Prabhath Silks store front from 1975' },
  { src: '/images/store-interior.png', alt: 'Spacious silk showroom interior' },
  { src: '/images/family-shopping.png', alt: 'Generations of happy families shopping' },
  { src: '/images/silk-fabrics.png', alt: 'Rich silk fabric collections' },
  { src: '/images/occasion-sarees.png', alt: 'Festival occasion sarees display' },
]

const achievementStats = [
  {
    icon: (
      <svg viewBox="0 0 40 40" className="size-10" fill="none">
        <circle cx="20" cy="20" r="17" stroke="currentColor" strokeWidth="1.5"/>
        <text x="20" y="16" textAnchor="middle" fill="currentColor" fontSize="10" fontFamily="serif" fontWeight="bold" stroke="none">50</text>
        <path d="M10 22 L30 22" stroke="currentColor" strokeWidth="0.8"/>
        <text x="20" y="30" textAnchor="middle" fill="currentColor" fontSize="5" fontFamily="serif" stroke="none">YEARS</text>
      </svg>
    ),
    value: '50+',
    label: 'YEARS',
    sub: 'Of Excellence',
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" className="size-10" fill="none">
        <circle cx="14" cy="13" r="5" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="26" cy="13" r="5" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M5 33 C5 25 23 25 23 33" stroke="currentColor" strokeWidth="1.5" fill="none"/>
        <path d="M20 33 C20 25 35 25 35 33" stroke="currentColor" strokeWidth="1.5" fill="none"/>
      </svg>
    ),
    value: '10,000+',
    label: 'HAPPY FAMILIES',
    sub: 'Trusted by Generations',
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" className="size-10" fill="none">
        <polygon points="20,4 23,14 34,14 26,21 29,32 20,26 11,32 14,21 6,14 17,14" stroke="currentColor" strokeWidth="1.5" fill="none"/>
      </svg>
    ),
    value: '100%',
    label: 'QUALITY ASSURED',
    sub: 'Authentic Silks & Fabrics',
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" className="size-10" fill="none">
        <path d="M20 6 C20 6 8 10 8 22 C8 30 20 36 20 36 C20 36 32 30 32 22 C32 10 20 6 20 6Z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
        <path d="M14 20l4 4 8-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    value: 'FAMILY',
    label: 'OWNED & OPERATED',
    sub: 'Personal Touch in Every Service',
  },
]

export default function FiftyYearsJourneyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">

        {/* Hero Banner */}
        <section className="relative min-h-[340px] overflow-hidden" style={{ backgroundColor: 'oklch(0.22 0.08 14)' }}>
          <div className="absolute right-0 top-0 h-full w-1/2 opacity-40">
            <Image src="/images/store-exterior.png" alt="" fill className="object-cover object-left" aria-hidden="true" />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, oklch(0.22 0.08 14) 0%, transparent 100%)' }}></div>
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 flex flex-col justify-center min-h-[340px]">
            <p className="font-heading text-sm tracking-[0.3em] uppercase mb-2" style={{ color: 'oklch(0.72 0.12 65)' }}>— OUR —</p>
            <h1 className="font-heading leading-none">
              <span className="block font-bold text-6xl md:text-7xl" style={{ color: 'oklch(0.72 0.12 65)' }}>50 YEARS</span>
              <span className="block font-medium italic text-4xl md:text-5xl mt-1" style={{ color: 'oklch(0.98 0.015 75)' }}>Journey</span>
            </h1>
            <div className="h-px w-24 my-4" style={{ backgroundColor: 'oklch(0.72 0.12 65)' }}></div>
            <p className="text-sm tracking-widest uppercase" style={{ color: 'oklch(0.72 0.12 65)' }}>
              OF TRUST, TRADITION &amp; TIMELESS ELEGANCE
            </p>
          </div>

          {/* 50 Years badge */}
          <div className="absolute right-16 top-1/2 -translate-y-1/2 hidden md:flex flex-col items-center justify-center size-40 rounded-full border-4" style={{ borderColor: 'oklch(0.72 0.12 65)' }}>
            <div className="font-heading font-bold text-4xl leading-none" style={{ color: 'oklch(0.72 0.12 65)' }}>50</div>
            <div className="font-heading font-bold text-sm tracking-wider" style={{ color: 'oklch(0.72 0.12 65)' }}>YEARS</div>
            <div className="text-xs tracking-widest mt-1" style={{ color: 'oklch(0.85 0.03 75)' }}>SINCE 1975</div>
          </div>
        </section>

        {/* Intro text */}
        <section className="py-12 bg-white">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <p className="font-heading text-lg md:text-xl font-medium leading-relaxed" style={{ color: 'oklch(0.33 0.11 14)' }}>
              For five decades, Prabhath Silks has been more than a store –
            </p>
            <p className="font-heading text-lg md:text-xl font-medium leading-relaxed mt-1" style={{ color: 'oklch(0.33 0.11 14)' }}>
              we are a part of your celebrations, your traditions and your cherished memories.
            </p>
            <div className="flex items-center justify-center gap-2 mt-5">
              <div className="h-px w-16" style={{ backgroundColor: 'oklch(0.72 0.12 65)' }}></div>
              <span style={{ color: 'oklch(0.72 0.12 65)' }}>✦</span>
              <div className="h-px w-16" style={{ backgroundColor: 'oklch(0.72 0.12 65)' }}></div>
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-14" style={{ backgroundColor: 'oklch(0.98 0.015 75)' }}>
          <div className="max-w-7xl mx-auto px-4">
            {/* Timeline images */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-0">
              {timelineItems.map((item) => (
                <div key={item.year} className="relative rounded overflow-hidden" style={{ aspectRatio: '4/3' }}>
                  <Image src={item.image} alt={`Prabhath Silks ${item.year} - ${item.title}`} fill className="object-cover" />
                  {item.isLast && (
                    <div className="absolute inset-0 flex items-center justify-center" style={{ backgroundColor: 'oklch(0.33 0.11 14 / 0.85)' }}>
                      <div className="text-center">
                        <div className="font-heading font-bold text-3xl" style={{ color: 'oklch(0.72 0.12 65)' }}>50</div>
                        <div className="font-heading font-bold text-xs tracking-wider" style={{ color: 'oklch(0.72 0.12 65)' }}>YEARS</div>
                        <div className="text-xs mt-1" style={{ color: 'oklch(0.98 0.015 75)' }}>Since 1975</div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Timeline connector dots */}
            <div className="hidden md:flex items-center justify-between relative mt-0 px-0">
              <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-px" style={{ backgroundColor: 'oklch(0.72 0.12 65)' }}></div>
              {timelineItems.map((item) => (
                <div key={item.year} className="relative flex flex-col items-center" style={{ width: '20%' }}>
                  <div className="size-9 rounded-full flex items-center justify-center z-10 relative" style={{ backgroundColor: 'oklch(0.33 0.11 14)', color: 'oklch(0.72 0.12 65)' }}>
                    {item.icon}
                  </div>
                </div>
              ))}
            </div>

            {/* Timeline text */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-4">
              {timelineItems.map((item) => (
                <div key={item.year} className="text-center">
                  <div className="font-heading font-bold text-2xl" style={{ color: 'oklch(0.33 0.11 14)' }}>{item.year}</div>
                  <div className="font-bold text-xs tracking-wide mt-1" style={{ color: 'oklch(0.33 0.11 14)' }}>{item.title}</div>
                  <p className="text-xs mt-2 leading-relaxed" style={{ color: 'oklch(0.55 0.04 14)' }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Memories */}
        <section className="py-14 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-10">
              <h2 className="font-heading text-2xl font-bold uppercase tracking-widest" style={{ color: 'oklch(0.18 0.05 14)' }}>
                MEMORIES THAT INSPIRE US
              </h2>
              <p className="text-sm mt-2" style={{ color: 'oklch(0.55 0.04 14)' }}>
                Through the years, your love and trust has been our greatest achievement.
              </p>
              <div className="flex items-center justify-center gap-2 mt-3">
                <div className="h-px w-16" style={{ backgroundColor: 'oklch(0.72 0.12 65)' }}></div>
                <span style={{ color: 'oklch(0.72 0.12 65)' }}>✦</span>
                <div className="h-px w-16" style={{ backgroundColor: 'oklch(0.72 0.12 65)' }}></div>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {memories.map((mem, i) => (
                <div key={i} className="relative rounded overflow-hidden group" style={{ aspectRatio: '4/3' }}>
                  <Image src={mem.src} alt={mem.alt} fill className="object-cover group-hover:scale-105 transition-transform duration-500 sepia" />
                </div>
              ))}
            </div>
            <div className="text-center mt-8">
              <button className="px-6 py-2.5 rounded text-sm font-semibold border-2 transition-colors flex items-center gap-2 mx-auto" style={{ borderColor: 'oklch(0.33 0.11 14)', color: 'oklch(0.33 0.11 14)' }}>
                VIEW MORE MEMORIES <ArrowRight className="size-4" />
              </button>
            </div>
          </div>
        </section>

        {/* Achievement Stats */}
        <section className="py-12" style={{ backgroundColor: 'oklch(0.33 0.11 14)' }}>
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {achievementStats.map((stat, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div style={{ color: 'oklch(0.72 0.12 65)' }}>{stat.icon}</div>
                  <div>
                    <div className="font-heading font-bold text-xl leading-tight" style={{ color: 'oklch(0.72 0.12 65)' }}>{stat.value}</div>
                    <div className="font-bold text-xs tracking-wide" style={{ color: 'oklch(0.98 0.015 75)' }}>{stat.label}</div>
                    <div className="text-xs mt-0.5" style={{ color: 'oklch(0.75 0.03 75)' }}>{stat.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="relative py-14 overflow-hidden" style={{ backgroundColor: 'oklch(0.96 0.03 70)' }}>
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div className="relative rounded-lg overflow-hidden aspect-video">
                <Image src="/images/family-shopping.png" alt="Generations of happy families at Prabhath Silks" fill className="object-cover" />
              </div>
              <div>
                <p className="font-heading text-4xl md:text-5xl font-medium leading-snug text-balance mb-6" style={{ color: 'oklch(0.18 0.05 14)' }}>
                  &ldquo;From grand weddings to joyful festivals, we bring you outfits that turn moments into cherished memories.&rdquo;
                </p>
                <Link href="/collections" className="inline-flex items-center gap-2 px-6 py-3 rounded text-sm font-bold transition-colors" style={{ backgroundColor: 'oklch(0.33 0.11 14)', color: 'oklch(0.98 0.015 75)' }}>
                  EXPLORE OUR COLLECTIONS <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  )
}
