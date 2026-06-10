import Image from 'next/image'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'

const galleryItems = [
  { src: '/images/silk-fabrics.png', alt: 'Authentic Silk Collections', label: 'Silk Collections' },
  { src: '/images/store-interior.png', alt: 'Spacious AC Showroom interior', label: 'Our Showroom' },
  { src: '/images/collection-wedding.png', alt: 'Bridal wedding saree collection', label: 'Wedding Collection' },
  { src: '/images/collection-sarees.png', alt: 'Beautiful sarees collection', label: 'Sarees Collection' },
  { src: '/images/family-shopping.png', alt: 'Happy family shopping at Prabhath Silks', label: 'Happy Families' },
  { src: '/images/collection-ethnic.png', alt: 'Ethnic wear collection', label: 'Ethnic Wear' },
  { src: '/images/store-exterior.png', alt: 'Prabhath Silks store exterior', label: 'Our Store' },
  { src: '/images/collection-womens.png', alt: "Women's wear collection", label: "Women's Wear" },
  { src: '/images/occasion-sarees.png', alt: 'Festive occasion sarees', label: 'Festive Collections' },
  { src: '/images/collection-mens.png', alt: "Men's wear collection", label: "Men's Wear" },
  { src: '/images/collection-kids.png', alt: 'Kids wear collection', label: 'Kids Wear' },
  { src: '/images/store-vintage.png', alt: 'Prabhath Silks through the years', label: 'Our History' },
]

export default function GalleryPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">

        {/* Hero */}
        <section className="relative py-16 text-center" style={{ backgroundColor: 'oklch(0.22 0.08 14)' }}>
          <h1 className="font-heading font-bold text-5xl uppercase tracking-widest" style={{ color: 'oklch(0.72 0.12 65)' }}>
            GALLERY
          </h1>
          <div className="h-px w-24 mx-auto mt-4" style={{ backgroundColor: 'oklch(0.72 0.12 65)' }}></div>
          <p className="mt-4 text-sm max-w-md mx-auto" style={{ color: 'oklch(0.80 0.03 75)' }}>
            A glimpse into our world of silk, tradition, and timeless elegance.
          </p>
        </section>

        {/* Gallery Grid */}
        <section className="py-14" style={{ backgroundColor: 'oklch(0.98 0.015 75)' }}>
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {galleryItems.map((item, i) => (
                <div key={i} className="relative group overflow-hidden rounded-lg" style={{ aspectRatio: '1/1' }}>
                  <Image src={item.src} alt={item.alt} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div
                    className="absolute inset-0 flex items-end opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: 'linear-gradient(to top, oklch(0.22 0.08 14 / 0.85) 0%, transparent 60%)' }}
                  >
                    <p className="text-xs font-semibold px-4 pb-4" style={{ color: 'oklch(0.98 0.015 75)' }}>{item.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  )
}
