import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Star } from 'lucide-react'

const testimonials = [
  {
    text: 'Our family has been shopping at Prabhath Silks for generations. The quality and service are absolutely exceptional!',
    author: 'Lakshmi S.',
    location: 'Moodbidri',
    rating: 5,
  },
  {
    text: 'The best wedding collection in Moodbidri. Variety, quality and designs are simply unmatched.',
    author: 'Ramesh B.',
    location: 'Udupi',
    rating: 5,
  },
  {
    text: 'Excellent collection, reasonable prices and very friendly staff. Highly recommend!',
    author: 'Kavitha P.',
    location: 'Kundapura',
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

export default function TestimonialsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">

        {/* Hero */}
        <section className="relative py-16 text-center" style={{ backgroundColor: 'oklch(0.22 0.08 14)' }}>
          <h1 className="font-heading font-bold text-5xl uppercase tracking-widest" style={{ color: 'oklch(0.72 0.12 65)' }}>
            TESTIMONIALS
          </h1>
          <div className="h-px w-24 mx-auto mt-4" style={{ backgroundColor: 'oklch(0.72 0.12 65)' }}></div>
          <p className="mt-4 text-sm max-w-md mx-auto" style={{ color: 'oklch(0.80 0.03 75)' }}>
            Hear from the families who have trusted us for generations.
          </p>
        </section>

        {/* Testimonials Grid */}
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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((t, i) => (
                <div key={i} className="bg-white rounded-lg p-6 shadow-sm border hover:shadow-md transition-shadow" style={{ borderColor: 'oklch(0.88 0.025 75)' }}>
                  <div className="text-4xl font-heading leading-none mb-3" style={{ color: 'oklch(0.72 0.12 65)' }}>&ldquo;&ldquo;</div>
                  <div className="flex gap-0.5 mb-3">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} className="size-3.5" style={{ fill: 'oklch(0.72 0.12 65)', color: 'oklch(0.72 0.12 65)' }} />
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed italic mb-5" style={{ color: 'oklch(0.45 0.05 14)' }}>{t.text}</p>
                  <div className="border-t pt-4" style={{ borderColor: 'oklch(0.88 0.025 75)' }}>
                    <p className="font-heading font-bold text-sm" style={{ color: 'oklch(0.33 0.11 14)' }}>{t.author}</p>
                    <p className="text-xs mt-0.5" style={{ color: 'oklch(0.55 0.04 14)' }}>{t.location}</p>
                  </div>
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
            <div className="flex items-center justify-center gap-2 mt-4">
              <div className="h-px w-16" style={{ backgroundColor: 'oklch(0.72 0.12 65)' }}></div>
              <span style={{ color: 'oklch(0.72 0.12 65)' }}>✦</span>
              <div className="h-px w-16" style={{ backgroundColor: 'oklch(0.72 0.12 65)' }}></div>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  )
}
