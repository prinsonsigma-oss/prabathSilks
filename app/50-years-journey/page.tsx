import Image from 'next/image'
import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ArrowRight } from 'lucide-react'

const timelineItems = [
  {
    year: '1975',
    title: 'A Humble Beginning',
    desc: 'The story of Prabath Silks began in 1975 when Founder Shri Prabhachandra Jain started a small family showroom of just 100 sq. ft. With dedication, honesty, and a commitment to quality, the foundation for a trusted textile brand was laid.',
    image: '/images/1975.png',
    icon: (
      <svg viewBox="0 0 32 32" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.5">
        <rect x="4" y="8" width="24" height="18" rx="2"/>
        <path d="M10 8V6a1 1 0 011-1h10a1 1 0 011 1v2"/>
      </svg>
    ),
  },
  {
    year: '1985',
    title: 'First Expansion',
    desc: "As customer trust grew, Prabath Silks expanded by opening a new branch and launching the Prabath Pillow & Bed Shop. Operating from a 400 sq. ft. space, this marked the company's first major milestone and broadened its product offerings.",
    image: '/images/1985.png',
    icon: (
      <svg viewBox="0 0 32 32" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="11" cy="11" r="4"/>
        <circle cx="21" cy="11" r="4"/>
        <path d="M3 26 C3 19 19 19 19 26"/>
        <path d="M17 26 C17 19 29 19 29 26"/>
      </svg>
    ),
  },
  {
    year: '1997',
    title: 'Growing with Customers',
    desc: 'Driven by increasing demand and customer loyalty, the family showroom expanded to 1,000 sq. ft., offering a wider collection of fabrics, garments, and household essentials under one roof.',
    image: '/images/2000.png',
    icon: (
      <svg viewBox="0 0 32 32" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.5">
        <circle cx="16" cy="11" r="5"/>
        <path d="M5 28 C5 20 27 20 27 28"/>
        <path d="M14 28 C14 20 27 20 27 28" className="opacity-0"/>
      </svg>
    ),
  },
  {
    year: '2010',
    title: 'A New Era of Retail',
    desc: 'Prabath Silks entered a new phase of growth by expanding to a 5,000 sq. ft. showroom. This transformation enhanced the shopping experience and strengthened its position as a leading destination for quality textiles and fashion.',
    image: '/images/2015.png',
    icon: (
      <svg viewBox="0 0 32 32" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.5">
        <rect x="3" y="12" width="26" height="16" rx="2"/>
        <path d="M8 12V9a8 8 0 0116 0v3"/>
      </svg>
    ),
  },
  {
    year: '2022',
    title: 'A Landmark Achievement',
    desc: 'On 6th November 2022, Prabath Silks achieved its biggest milestone with the inauguration of a magnificent 30,000 sq. ft. showroom. This state-of-the-art retail destination brought together an extensive range of fashion, textiles, home furnishings, and lifestyle products, reflecting nearly five decades of trust and excellence.',
    image: '/images/foot.png',
    isLast: true,
    icon: (
      <svg viewBox="0 0 32 32" className="size-7" fill="none" stroke="currentColor" strokeWidth="2.5">
        <circle cx="16" cy="16" r="13"/>
        <text x="16" y="21" textAnchor="middle" fill="currentColor" fontSize="13" fontFamily="serif" fontWeight="bold" stroke="none">50</text>
      </svg>
    ),
  },
  {
    year: '2025',
    title: '50 years Achievement',
    desc: 'On 6th November 2022, Prabath Silks achieved its biggest milestone with the inauguration of a magnificent 30,000 sq. ft. showroom. This state-of-the-art retail destination brought together an extensive range of fashion, textiles, home furnishings, and lifestyle products, reflecting nearly five decades of trust and excellence.',
    image: '/images/50yrs.png',
    isLast: true,
    icon: (
      <svg viewBox="0 0 32 32" className="size-7" fill="none" stroke="currentColor" strokeWidth="2.5">
        <circle cx="16" cy="16" r="13"/>
        <text x="16" y="21" textAnchor="middle" fill="currentColor" fontSize="13" fontFamily="serif" fontWeight="bold" stroke="none">50</text>
      </svg>
    ),
  },
]

const memories = [
  { src: '/images/1975.png', alt: 'Old Prabhath Silks store front from 1975' },
  { src: '/images/1985.png', alt: 'Spacious silk showroom interior' },
  { src: '/images/families.png', alt: 'Generations of happy families shopping' },
  { src: '/images/silk-fabrics.png', alt: 'Rich silk fabric collections' },
  { src: '/images/occasion.png', alt: 'Festival occasion sarees display' },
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
    images:"/images/50.png",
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
    images:'/images/fam.png',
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
    images:'/images/diamond.png',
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
    images:'/images/fam1.png',
  },
]

export default function FiftyYearsJourneyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">

        {/* Hero Banner */}
        <section
  className="relative overflow-hidden min-h-[900px] flex items-center"
  style={{ backgroundColor: 'oklch(0.22 0.08 14)' }}
>
  {/* Background Image */}
  <Image
    src="/images/c1.png"
    alt="Prabhath Silks Heritage"
    fill
    priority
    className="object-cover object-center opacity-70"
  />

  {/* Dark overlay gradient */}
  <div
    className="absolute inset-0"
    // style={{
    //   background:
    //     'linear-gradient(to right, oklch(0.22 0.08 14) 20%, transparent 100%)',
    // }}
  />
  {/* <div className="absolute left-1/2 top-[80%] -translate-x-1/2 -translate-y-1/2 z-10 hidden md:block">
    <Image
      src="/images/50bg.png"
      alt="Center Visual"
      width={350}
      height={350}
      className="object-contain"
    />
  </div> */}

  {/* Content Overlay */}
  <div className="relative z-10 max-w-7xl mx-auto w-full px-6 lg:px-14">
    <div className="max-w-2xl">

      <p
        className="text-2xl tracking-[0.3em] font-semibold uppercase mb-3"
        style={{ color: 'oklch(0.33 0.11 14)' }}
      >
        — OUR —
      </p>

      <h1 className="font-heading mb-4 leading-tight">
        <span
          className="block font-bold text-5xl md:text-7xl"
          style={{ color: 'oklch(0.33 0.11 14)' }}
        >
          50 YEARS
        </span>

        <span
          className="block font-medium italic text-3xl md:text-5xl mt-2"
          style={{ color: 'oklch(0.33 0.11 14)' }}
        >
          Journey
        </span>
      </h1>

      <div
        className="h-px w-24 my-5"
        style={{ backgroundColor: 'oklch(0.72 0.12 65)' }}
      />

      <p
        className="text-sm tracking-widest uppercase font-bold"
        style={{ color: 'oklch(0.72 0.12 65)' }}
      >
        OF TRUST, TRADITION & TIMELESS ELEGANCE
      </p>
      <div className="flex items-center gap-2 mt-3">
                <div className="h-px w-16" style={{ backgroundColor: 'oklch(0.72 0.12 65)' }}></div>
                <span style={{ color: 'oklch(0.72 0.12 65)' }}>✦</span>
                <div className="h-px w-16" style={{ backgroundColor: 'oklch(0.72 0.12 65)' }}></div>
              </div>
    </div>
  </div>
        </section>

        {/* Intro text */}
        <section className="py-10 bg-white">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <p className="font-heading text-lg md:text-xl font-medium leading-relaxed" style={{ color: 'black' }}>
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
        <section className="py-6" style={{ backgroundColor: 'oklch(0.98 0.015 75)' }}>
          <div className="max-w-7xl mx-auto px-4">
            {/* Timeline images */}
            <div className="grid grid-cols-2 md:grid-cols-6 gap-3 mb-0">
              {timelineItems.map((item) => (
                <div key={item.year} className="relative rounded overflow-hidden" style={{ aspectRatio: '4/3' }}>
                  <Image src={item.image} alt={`Prabhath Silks ${item.year} - ${item.title}`} fill className="object-cover" />
                  {item.isLast && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      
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
            <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mt-4">
              {timelineItems.map((item) => (
                <div key={item.year} className="text-center">
                  <div className="font-heading font-bold text-3xl" style={{ color: 'oklch(0.33 0.11 14)' }}>{item.year}</div>
                  <div className="font-bold text-xl tracking-wide mt-1" style={{ color: 'oklch(0.33 0.11 14)' }}>{item.title}</div>
                  <p className="text-l mt-2 leading-relaxed text-justify" style={{ color: 'black' }}>{item.desc}</p>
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
            {/* <div className="text-center mt-8">
              <Link 
              href="/gallery"
              className="w-fit px-6 py-2.5 rounded text-sm font-semibold border-2 transition-colors flex items-center gap-2 mx-auto" style={{ borderColor: 'oklch(0.33 0.11 14)', color: 'oklch(0.33 0.11 14)' }}>
                VIEW MORE MEMORIES <ArrowRight className="size-4" />
              </Link>
            </div> */}
          </div>
        </section>

        {/* Achievement Stats */}
        <section className="py-3" style={{ backgroundColor: "white" }}>
          <div className="max-w-7xl mx-auto rounded-2xl px-6 py-10" style={{ backgroundColor: 'oklch(0.21 0.11 12)' }}>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {achievementStats.map((stat, i) => (
                <div key={i} className="flex items-center gap-4 ">
                  <div style={{ color: 'oklch(0.72 0.12 65)' }}>
                      <Image
                      alt={stat.label}
                        src={stat.images}
                        width={90}
                        height={90}
                      />
                    </div>
                  <div>
                    <div className="font-heading font-bold text-2xl leading-tight" style={{ color: 'oklch(0.72 0.12 65)' }}>{stat.value}</div>
                    <div className="font-bold text-l tracking-wide" style={{ color: 'oklch(0.98 0.015 75)' }}>{stat.label}</div>
                    <div className="text-m mt-0.5" style={{ color: 'oklch(0.75 0.03 75)' }}>{stat.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Banner */}
      <section
  className="relative py-10 sm:py-14 h-[420px] sm:h-[500px] overflow-hidden"
  style={{ backgroundColor: 'oklch(0.96 0.03 70)' }}
>
  {/* Background Image */}
  <Image
    src="/images/50info.png"
    alt="Generations of happy families at Prabhath Silks"
    fill
    className="object-cover object-[10%_center] opacity-60 md:opacity-100"
  />

  {/* Optional overlay for readability */}
  <div className="absolute inset-0 bg-black/10 sm:bg-transparent" />

  {/* Content Layer */}
  <div className="absolute inset-0 flex items-center">
    <div className="max-w-7xl mx-auto w-full px-4 flex justify-center sm:justify-end">

      {/* Text Box */}
      <div className="max-w-md sm:max-w-2xl text-center sm:text-right">

        <p
          className="
            font-heading font-medium leading-snug
            text-lg sm:text-2xl md:text-3xl
            mb-4 sm:mb-6
           text-[oklch(0.33_0.11_14)]
          "
        >
          “From grand weddings to joyful festivals, we bring you outfits that turn moments into cherished memories.”
        </p>

        <Link
          href="/collections"
          className="
            inline-flex items-center gap-2 font-bold transition-colors
            px-4 py-2 sm:px-6 sm:py-3
            text-xs sm:text-sm
            rounded
            bg-[oklch(0.33_0.11_14)] text-[oklch(0.98_0.015_75)]
          "
        >
          EXPLORE OUR COLLECTIONS <ArrowRight className="size-3 sm:size-4" />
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
