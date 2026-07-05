'use client';

import { useState } from "react";
import Image from 'next/image'
import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ArrowRight } from 'lucide-react'
import ComingSoonModal from '../comingsoon/page'

const mainCollections = [
  {
    name: 'WEDDING COLLECTION',
    sub: 'For your grand moments',
    image: '/images/collection-wedding.png',
    href: '/contact',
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
    href: '/contact',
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
    href: '/contact',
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
    href: '/contact',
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
    href: '/contact',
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
    href: '/contact',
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
    image: '/images/arrival.png',
    cta: 'SHOP NOW',
  },
  {
    name: 'PURE SILK COLLECTION',
    sub: '100% Authentic Silk & Fabrics',
    bg: 'oklch(0.30 0.08 200)',
    textColor: 'oklch(0.98 0.015 75)',
    accent: 'oklch(0.72 0.12 65)',
    image: '/images/silk.png',
    cta: 'SHOP NOW',
  },
  {
    name: 'FESTIVE COLLECTION',
    sub: 'Celebrate every festival in style',
    bg: 'oklch(0.75 0.15 290)',
    textColor: 'oklch(0.98 0.015 75)',
    image: '/images/festive.png',
    cta: 'SHOP NOW',
  },
  {
    name: 'GIFTING COLLECTION',
    sub: 'Perfect gifts for your loved ones',
    bg: 'oklch(0.95 0.025 75)',
    textColor: 'oklch(0.33 0.11 14)',
    image: '/images/gifting.png',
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
  const [openModal, setOpenModal] = useState(false);
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">

        {/* Hero Banner */}
        <section
  className="relative overflow-hidden min-h-[420px] flex items-center"
  style={{ backgroundColor: 'oklch(0.22 0.08 14)' }}
>
  <Image
    src="/images/collection.png"
    alt="Collections"
    fill
    priority
    className="object-cover object-right opacity-50 md:opacity-100"
  />

  <div className="relative z-10 max-w-7xl mx-auto w-full px-6 lg:px-14">
    <div className="max-w-xl">
      <p
        className="font-heading italic text-2xl mb-1"
        style={{ color: 'oklch(0.72 0.12 65)' }}
      >
        Our
      </p>

      <h1
        className="font-heading font-bold text-5xl md:text-7xl uppercase tracking-tight"
        style={{ color: 'oklch(0.72 0.12 65)' }}
      >
        COLLECTIONS
      </h1>

      <div
        className="h-px w-24 my-4"
        style={{ backgroundColor: 'oklch(0.72 0.12 65)' }}
      />

      <p
        className="text-base max-w-md leading-relaxed"
        style={{ color: 'oklch(0.85 0.025 75)' }}
      >
        Handpicked for every occasion, woven with authenticity &amp; love.
      </p>
      <div className="flex items-center justify-center gap-2 mt-3">
                <div className="h-px w-16" style={{ backgroundColor: 'oklch(0.72 0.12 65)' }}></div>
                <span style={{ color: 'oklch(0.72 0.12 65)' }}>✦</span>
                <div className="h-px w-16" style={{ backgroundColor: 'oklch(0.72 0.12 65)' }}></div>
              </div>
    </div>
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
                    <button
                      onClick={() => setOpenModal(true)}
                      className="mt-2 px-3 py-1.5 rounded text-xs font-bold tracking-wide transition-colors flex items-center gap-1"
                      style={{
                        backgroundColor: 'oklch(0.33 0.11 14)',
                        color: 'oklch(0.98 0.015 75)',
                      }}
                    >
                      EXPLORE NOW
                      <ArrowRight className="size-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Special Collections */}
        <section className="pb-14" style={{ backgroundColor: 'oklch(0.98 0.015 75)' }}>
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 ">
              {specialCollections.map((col) => (
                <div
                  key={col.name}
                  className="relative rounded-lg overflow-hidden group cursor-pointer "
                  style={{ backgroundColor: col.bg, minHeight: '200px' }}
                >
                  <div className="absolute inset-0">
                    <Image src={col.image} alt="" fill className="object-cover" aria-hidden="true" />
                  </div>
                  <div className="relative z-10 p-5 flex flex-col justify-between h-full min-h-[200px]">
                    <div>
                      <p className="font-heading font-bold text-l leading-tight" style={{ color: col.accent ?? col.textColor }}>{col.name}</p>
                      <p className="text-m mt-1 leading-relaxed" style={{ color: col.textColor, opacity: 0.85 }}>{col.sub}</p>
                    </div>
                    <button
  onClick={() => setOpenModal(true)}
  className="mt-4 self-start px-4 py-1.5 rounded text-sm font-bold tracking-wide flex items-center gap-1"
  style={{
    backgroundColor: "oklch(0.33 0.11 14)",
    color: "oklch(0.98 0.015 75)",
  }}
>
  {col.cta}
  <ArrowRight className="size-3" />
</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Strip */}
        <section className="max-w-[78rem] mx-auto rounded-lg -px-3 mb-10 py-8 bg-white border-y" style={{ borderColor: 'oklch(0.88 0.025 75)' }}>
          <div className="max-w-7xl mx-auto px-2">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {features.map((f, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="size-14 rounded-full flex items-center justify-center shrink-0" style={{ border: '1.5px solid oklch(0.72 0.12 65)' }}>
                    <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="oklch(0.72 0.12 65)" strokeWidth="2.5">
                      <path d="M12 3l2 6h6l-5 4 2 6-5-4-5 4 2-6-5-4h6z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="font-heading font-bold text-l leading-tight" style={{ color: 'oklch(0.33 0.11 14)' }}>{f.label}</p>
                    <p className="text-m" style={{ color: 'oklch(0.55 0.04 14)' }}>{f.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Assistance Banner */}
<section className="max-w-7xl mx-auto px-4 mb-10 sm:mb-12">
  <div className="relative rounded-lg overflow-hidden">

    {/* Background Image */}
    <Image
      src="/images/assist.png"
      alt="Personal Assistance"
      width={1200}
      height={300}
      className="w-full h-[220px] sm:h-[280px] md:h-[550px] object-cover opacity-80 md:opacity-100"
    />

    {/* Overlay */}
    <div className="absolute inset-0 flex flex-col md:flex-row items-center justify-center md:justify-between px-4 sm:px-6 gap-4 md:gap-0">

      {/* Text */}
      <div className="text-center md:text-left max-w-md">

        <h2
          className="
            text-lg sm:text-2xl md:text-3xl font-semibold leading-snug
            text-[oklch(0.98_0.015_75)]
          "
        >
          Can&apos;t find what you&apos;re looking for?
        </h2>

        <p
          className="
            text-sm sm:text-lg md:text-xl mt-1 sm:mt-2 leading-snug
            text-[oklch(0.80_0.03_75)]
          "
        >
          Our experts are here to help you choose the perfect outfit.
        </p>

      </div>

      {/* Button */}
      <a
        href="https://wa.me/919845366475"
        className="
          flex items-center gap-2 whitespace-nowrap
          px-4 py-2 sm:px-5 sm:py-2.5
          rounded-md font-semibold
          text-xs sm:text-sm md:text-base
          bg-[oklch(0.72_0.12_65)] text-[oklch(0.18_0.05_14)]
        "
      >
        <svg className="size-4" fill="currentColor" viewBox="0 0 24 24">
          {/* WhatsApp icon */}
        </svg>
        GET PERSONAL ASSISTANCE
      </a>

    </div>
  </div>
</section>
      </main>
      <ComingSoonModal
  open={openModal}
  onClose={() => setOpenModal(false)}
/>
      <Footer />
    </div>
  )
}
