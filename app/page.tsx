import Image from 'next/image'
import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import EmblaCarousel from '@/components/EmblaCarousel'
import { MapPin, Star, ArrowRight, Mail } from 'lucide-react'
import {
  Snowflake,
  Car,
  BadgeCheck,
  Users,
  HeartHandshake,
  Award,
} from 'lucide-react'

const features = [
  { icon: Snowflake, text: 'Centralised AC Showroom' },
  { icon: Car, text: 'Ample Car Parking' },
  { icon: BadgeCheck, text: 'Premium Quality' },
  { icon: Users, text: 'Experienced Staff' },
  { icon: HeartHandshake, text: 'Family Friendly Shopping' },
  { icon: Award, text: 'Trusted Since 1975' },
]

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

const collections = [
  { name: 'WEDDING\nCOLLECTION', image: '/images/collection-wedding.png', href: '/collections' },
  { name: 'SAREES\nCOLLECTION', image: '/images/collection-sarees.png', href: '/collections' },
  { name: 'ETHNIC WEAR\nCOLLECTION', image: '/images/collection-ethnic.png', href: '/collections' },
  { name: "WOMEN'S WEAR\nCOLLECTION", image: '/images/collection-womens.png', href: '/collections' },
  { name: "MEN'S WEAR\nCOLLECTION", image: '/images/collection-mens.png', href: '/collections' },
  { name: 'KIDS WEAR\nCOLLECTION', image: '/images/collection-kids.png', href: '/collections' },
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
  {
    text: 'We have been buying our festival sarees here for over 20 years. Never disappointed. Always find exactly what we need.',
    author: 'Savitha R.',
    location: 'Moodbidri',
    rating: 5,
  },
  {
    text: "The staff here is incredibly knowledgeable and patient. They helped my daughter find her perfect wedding saree. Thank you!",
    author: 'Meena K.',
    location: 'Mangaluru',
    rating: 5,
  },
  {
    text: 'Such a wonderful showroom – clean, spacious and well-organised. The silk collection is simply breathtaking.',
    author: 'Anitha D.',
    location: 'Belthangady',
    rating: 5,
  },
  {
    text: 'I travel all the way from Bangalore to shop here. The authenticity of the silk fabrics is unmatched anywhere else.',
    author: 'Priya M.',
    location: 'Bangalore',
    rating: 5,
  },
  {
    text: "Got my mother's silk sarees for Deepavali here. She was absolutely delighted with the quality and designs. Will return!",
    author: 'Suresh N.',
    location: 'Puttur',
    rating: 5,
  },
  {
    text: 'The best place for traditional silk sarees in Coastal Karnataka. A name that stands for trust and quality since decades.',
    author: 'Geetha B.',
    location: 'Udupi',
    rating: 5,
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">

        {/* Hero */}
        <section className="relative min-h-[65vh] sm:min-h-[80vh] md:min-h-screen overflow-hidden">
  <Image
    src="/images/herosection.png"
    alt="Prabhath Silks"
    fill
    priority
    className="object-cover md:object-cover"
  />

  {/* Content */}
  <div className="absolute inset-0 flex items-center">
    <div className="max-w-7xl mx-auto w-full px-3 sm:px-6 lg:px-14">
      <div className="max-w-sm sm:max-w-xl">

        {/* Top text */}
        <div className="text-sm sm:text-xl md:text-2xl italic text-amber-700 mb-1">
          Celebrating
        </div>

        <h1>
          <span className="block text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-bold text-amber-700 leading-none">
            50 YEARS
          </span>

          <span className="block text-sm sm:text-xl md:text-3xl font-semibold tracking-wide sm:tracking-wider md:tracking-widest mt-1 sm:mt-2">
            OF ELEGANCE & TRUST
          </span>

          <span className="block mt-2 text-[10px] sm:text-sm font-medium tracking-widest border-y py-1 border-amber-700 text-center max-w-fit px-3 sm:px-4">
            — SINCE 1975 —
          </span>

          <div className="flex items-center gap-2 mt-2 sm:mt-3">
            <div
              className="h-px w-8 sm:w-16"
              style={{ backgroundColor: "oklch(0.72 0.12 65)" }}
            />
            <span style={{ color: "oklch(0.72 0.12 65)" }}>✦</span>
            <div
              className="h-px w-8 sm:w-16"
              style={{ backgroundColor: "oklch(0.72 0.12 65)" }}
            />
          </div>
        </h1>

        {/* Paragraph */}
        <p className="mt-3 sm:mt-4 max-w-sm sm:max-w-md text-xs sm:text-base text-gray-700 leading-snug sm:leading-normal">
          From grand weddings to joyful festivals, we bring you outfits
          that turn moments into cherished memories.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 mt-5 sm:mt-8">

          <Link
            href="/collections"
            className="flex items-center justify-center gap-2 px-4 py-2 sm:px-5 sm:py-3 rounded-md text-xs sm:text-sm font-semibold text-white"
            style={{ backgroundColor: "oklch(0.33 0.11 14)" }}
          >
            EXPLORE COLLECTIONS
            <ArrowRight className="size-3 sm:size-4" />
          </Link>

          <Link
            href="/contact"
            className="flex items-center justify-center gap-2 px-4 py-2 sm:px-5 sm:py-3 rounded-md border text-xs sm:text-sm font-semibold"
            style={{
              borderColor: "oklch(0.33 0.11 14)",
              color: "oklch(0.33 0.11 14)",
            }}
          >
            <MapPin className="size-3 sm:size-4" />
            VISIT SHOWROOM
          </Link>

          <a
            href="https://wa.me/919845366475"
            className="flex items-center justify-center gap-2 px-4 py-2 sm:px-5 sm:py-3 rounded-md text-xs sm:text-sm font-semibold text-white bg-green-500"
          >
            WHATSAPP US
          </a>

        </div>

      </div>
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
        <section className="py-6" style={{ backgroundColor: 'oklch(0.98 0.015 75)' }}>
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-10">
              <p className="text-l tracking-[0.3em] font-semibold uppercase mb-2" style={{ color: 'oklch(0.72 0.12 65)' }}>OUR COLLECTIONS</p>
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
            <div className="grid grid-cols-1 md:grid-cols-3 mt-6 rounded-md overflow-hidden border">
              <div className="p-6 flex items-center gap-4" style={{ backgroundColor: 'oklch(0.33 0.11 14)', borderRight: '1px solid oklch(0.88 0.025 75)' }}>
                <div className="size-20 shrink-0 overflow-hidden ">
  <Image
    src="/images/gift.png"
    alt="Exclusive Designs"
    width={64}
    height={64}
    className="h-full w-full object-cover"
  />
</div>
                <div>
                  <div className="font-heading font-bold text-sm" style={{ color: 'oklch(0.72 0.12 65)' }}>EXCLUSIVE DESIGNS</div>
                  <div className="text-xs mt-0.5" style={{ color: 'oklch(0.85 0.03 75)' }}>For Weddings, Festivals &amp; Special Moments</div>
                </div>
              </div>
              <div className="p-6 flex items-center gap-4" style={{ backgroundColor: 'oklch(0.33 0.11 14)', borderRight: '1px solid oklch(0.88 0.025 75)' }}>
                <div className="size-20 shrink-0 overflow-hidden ">
  <Image
    src="/images/saree.png"
    alt="Exclusive Designs"
    width={64}
    height={64}
    className="h-full w-full object-cover"
  />
</div>
                <div>
                  <div className="font-heading font-bold text-sm" style={{ color: 'oklch(0.72 0.12 65)' }}>AUTHENTIC SILKS</div>
                  <div className="text-xs mt-0.5" style={{ color: 'oklch(0.85 0.03 75)' }}>Exquisite Collection of Pure Silks &amp; Fabrics</div>
                </div>
              </div>
              <div className="p-6 flex items-center gap-4" style={{ backgroundColor: 'oklch(0.33 0.11 14)' }}>
                <div className="size-20 shrink-0 overflow-hidden ">
  <Image
    src="/images/diya.png"
    alt="Exclusive Designs"
    width={70}
    height={67}
    className="h-full w-105px object-contain"
  />
</div>
                <div>
                  <div className="font-heading font-bold text-sm" style={{ color: 'oklch(0.72 0.12 65)' }}>PERFECT FOR EVERY OCCASION</div>
                  <div className="text-xs mt-0.5" style={{ color: 'oklch(0.85 0.03 75)' }}>Weddings, Festivals, Parties &amp; Everyday Elegance</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Store Story */}
        <section className="py-14 bg-white min-h-[600px]">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div className="relative h-[500px] rounded overflow-hidden group">

  {/* Image */}
  <Image
    src="/images/dest.png"
    alt="Prabhath Silks store exterior"
    fill
    className="object-cover  object-top transition-transform duration-300 group-hover:scale-105"
  />

  {/* Overlay */}
  <a
    href="https://www.google.com/local/place/fid/0x3ba4aaec021c846b:0xbfafe7f4370f232/photosphere?iu=https://lh3.googleusercontent.com/gps-cs-s/APNQkAEHGLJ-FaUwFpeGvTSMYyRPuTyEPf6U36cK3QR2wXIHvbwrxLJxuyL_elr5dPwbNjr0fGBCspxB4rfUOGPL7_bXNgvB7FlT6mOTck7Xa7ickBb_I3JIDAQtkIog_NlBP7P-PcVgJQ%3Dw160-h106-k-no-pi-20-ya344.71924-ro-0-fo100&ik=CAoSF0NJSE0wb2dLRUlDQWdJQzE4Sm5SakFF"
    target="_blank"
    rel="noopener noreferrer"
    className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/40 transition-all duration-300"
  >
    <span className="text-white font-semibold tracking-wide opacity-0 group-hover:opacity-100 transition-all duration-300">
      VIEW MORE
    </span>
  </a>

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

        {/* our brands */}
        <section className="py-14" style={{ backgroundColor: 'oklch(0.98 0.015 75)' }}>
  <div className="max-w-7xl mx-auto px-4">

    {/* Heading */}
    <div className="text-center mb-10">
      <h2
        className="font-heading text-2xl font-bold uppercase tracking-widest"
        style={{ color: 'oklch(0.18 0.05 14)' }}
      >
        OUR BRANDS
      </h2>

      <div className="flex items-center justify-center gap-2 mt-3">
        <div className="h-px w-16" style={{ backgroundColor: 'oklch(0.72 0.12 65)' }}></div>
        <span style={{ color: 'oklch(0.72 0.12 65)' }}>✦</span>
        <div className="h-px w-16" style={{ backgroundColor: 'oklch(0.72 0.12 65)' }}></div>
      </div>
    </div>

    {/* Image Grid */}
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
      {[
        "/images/b1.png",
        "/images/b2.jpeg",
        "/images/b3.jpeg",
        "/images/b4.jpeg",
        "/images/b5.jpeg",
        "/images/b6.jpeg",
        "/images/b7.png",
        "/images/b8.png",
        "/images/b9.png",
        "/images/b10.png",
        "/images/b11.png",
        "/images/b12.png",
        "/images/b13.png",
      ].map((src, idx) => (
        <div
          key={idx}
          className="flex items-center justify-center p-3 bg-white rounded-xl shadow-sm hover:shadow-md transition"
        >
          <img
            src={src}
            alt={`Brand ${idx + 1}`}
            className="max-h-16 object-contain"
          />
        </div>
      ))}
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
            <EmblaCarousel testimonials={testimonials} />
          </div>
        </section>

        {/* Quote Banner */}
        {/* <section className="py-12" style={{ backgroundColor: 'oklch(0.33 0.11 14)' }}>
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
        </section> */}
        <section
  className="py-0"
  style={{ backgroundColor: 'oklch(0.98 0.015 75)' }}
>
  <div className="max-w-7xl mx-auto px-4">
    <div
      className="flex flex-wrap lg:flex-nowrap items-center justify-center lg:justify-between gap-6 mb-9 border rounded-md px-4 sm:px-6 py-4"
      style={{
        borderColor: 'oklch(0.88 0.025 75)',
        backgroundColor: 'oklch(0.92 0.03 78)',
      }}
    >
      {features.map((item) => {
        const Icon = item.icon

        return (
          <div
            key={item.text}
            className="flex items-center gap-2 w-full sm:w-auto justify-center"
          >
            <Icon
              className="size-7 sm:size-8 lg:size-10 shrink-0"
              style={{ color: 'oklch(0.72 0.12 65)' }}
            />

            <span
              className="text-sm sm:text-base lg:text-lg font-semibold text-center"
              style={{ color: 'oklch(0.33 0.11 14)' }}
            >
              {item.text}
            </span>
          </div>
        )
      })}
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
