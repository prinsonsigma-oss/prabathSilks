'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X, ChevronDown, MessageCircle, MapPin, Car, Wind } from 'lucide-react'
import { cn } from '@/lib/utils'

const collections = [
  { name: 'Wedding Collection', href: '/collections/wedding' },
  { name: 'Sarees Collection', href: '/collections/sarees' },
  { name: 'Ethnic Wear Collection', href: '/collections/ethnic-wear' },
  { name: "Women's Wear Collection", href: '/collections/womens-wear' },
  { name: "Men's Wear Collection", href: '/collections/mens-wear' },
  { name: 'Kids Wear Collection', href: '/collections/kids-wear' },
]

const navLinks = [
  { name: 'HOME', href: '/' },
  { name: 'ABOUT US', href: '/about' },
  { name: 'COLLECTIONS', href: '/collections', children: collections },
  { name: '50 YEARS JOURNEY', href: '/50-years-journey' },
  { name: 'GALLERY', href: '/gallery' },
  { name: 'TESTIMONIALS', href: '/testimonials' },
  { name: 'CONTACT US', href: '/contact' },
]

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [collectionsOpen, setCollectionsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top bar */}
      <div className="bg-maroon-dark text-[oklch(0.98_0.015_75)] text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 md:gap-6">
            <span className="flex items-center gap-1.5">
              <Wind className="size-3" />
              Centralised AC Showroom
            </span>
            <span className="flex items-center gap-1.5">
              <Car className="size-3" />
              Ample Car Parking
            </span>
          </div>
          <div className="hidden md:flex items-center gap-1 font-heading text-[oklch(0.72_0.12_65)] font-medium text-xs">
            <span className="text-[oklch(0.72_0.12_65)] text-sm">✦</span>
            <span className="tracking-wider">50 YEARS OF TRUST &amp; TRADITION</span>
            <span className="text-[oklch(0.72_0.12_65)] text-sm">✦</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[oklch(0.98_0.015_75)] opacity-80 text-xs hidden sm:inline">Follow Us:</span>
            <a href="https://facebook.com" aria-label="Facebook" className="hover:text-[oklch(0.72_0.12_65)] transition-colors">
              <svg className="size-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            </a>
            <a href="https://instagram.com" aria-label="Instagram" className="hover:text-[oklch(0.72_0.12_65)] transition-colors">
              <svg className="size-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
            </a>
            <a href="https://wa.me/919845366475" aria-label="WhatsApp" className="hover:text-[oklch(0.72_0.12_65)] transition-colors">
              <svg className="size-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
            </a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="bg-[oklch(1_0_0)] shadow-sm border-b border-[oklch(0.88_0.025_75)]">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-6">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <div className="size-14 rounded-full bg-maroon flex items-center justify-center">
              <svg viewBox="0 0 60 60" className="size-12" fill="none">
                <circle cx="30" cy="30" r="28" fill="oklch(0.33 0.11 14)" />
                <text x="30" y="26" textAnchor="middle" fill="oklch(0.72 0.12 65)" fontSize="8" fontFamily="serif" fontWeight="bold">PRABHATH</text>
                <path d="M20 30 Q30 20 40 30 Q30 40 20 30" fill="oklch(0.72 0.12 65)" opacity="0.8"/>
                <text x="30" y="42" textAnchor="middle" fill="oklch(0.98 0.015 75)" fontSize="5" fontFamily="serif">SILKS</text>
              </svg>
            </div>
            <div>
              <div className="font-heading font-bold text-[oklch(0.33_0.11_14)] text-xl leading-tight tracking-wide">
                PRABHATH SILKS
              </div>
              <div className="text-[oklch(0.33_0.11_14)] text-xs tracking-widest font-medium">MOODBIDRI</div>
              <div className="flex items-center gap-1 mt-0.5">
                <div className="h-px flex-1 bg-[oklch(0.72_0.12_65)]"></div>
                <span className="text-[oklch(0.72_0.12_65)] text-[10px] tracking-wider">SINCE 1975</span>
                <div className="h-px flex-1 bg-[oklch(0.72_0.12_65)]"></div>
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.name} className="relative group">
                  <button className="flex items-center gap-0.5 px-2 py-1.5 text-xs font-semibold text-[oklch(0.18_0.05_14)] hover:text-[oklch(0.33_0.11_14)] tracking-wide transition-colors">
                    {link.name}
                    <ChevronDown className="size-3" />
                  </button>
                  <div className="absolute top-full left-0 pt-1 hidden group-hover:block z-50 min-w-52">
                    <div className="bg-white shadow-lg border border-[oklch(0.88_0.025_75)] rounded overflow-hidden">
                      {link.children.map((child) => (
                        <Link
                          key={child.name}
                          href={child.href}
                          className="block px-4 py-2.5 text-xs font-medium text-[oklch(0.18_0.05_14)] hover:bg-[oklch(0.96_0.02_75)] hover:text-[oklch(0.33_0.11_14)] transition-colors border-b border-[oklch(0.93_0.02_75)] last:border-0"
                        >
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={link.name}
                  href={link.href}
                  className="px-2 py-1.5 text-xs font-semibold text-[oklch(0.18_0.05_14)] hover:text-[oklch(0.33_0.11_14)] tracking-wide transition-colors border-b-2 border-transparent hover:border-[oklch(0.33_0.11_14)]"
                >
                  {link.name}
                </Link>
              )
            )}
          </nav>

          {/* WhatsApp CTA */}
          <a
            href="https://wa.me/919845366475"
            className="hidden lg:flex items-center gap-2 bg-[oklch(0.33_0.11_14)] text-[oklch(0.98_0.015_75)] px-4 py-2 rounded text-xs font-semibold hover:bg-[oklch(0.28_0.1_14)] transition-colors shrink-0"
          >
            <svg className="size-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
            WHATSAPP US
          </a>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2 text-[oklch(0.33_0.11_14)]"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-[oklch(0.88_0.025_75)] shadow-lg">
          <nav className="flex flex-col" aria-label="Mobile navigation">
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.name}>
                  <button
                    className="w-full flex items-center justify-between px-4 py-3 text-sm font-semibold text-[oklch(0.18_0.05_14)] border-b border-[oklch(0.93_0.02_75)] tracking-wide"
                    onClick={() => setCollectionsOpen(!collectionsOpen)}
                  >
                    {link.name}
                    <ChevronDown className={cn('size-4 transition-transform', collectionsOpen && 'rotate-180')} />
                  </button>
                  {collectionsOpen &&
                    link.children.map((child) => (
                      <Link
                        key={child.name}
                        href={child.href}
                        onClick={() => setMobileOpen(false)}
                        className="block pl-8 pr-4 py-2.5 text-sm text-[oklch(0.18_0.05_14)] border-b border-[oklch(0.93_0.02_75)] hover:bg-[oklch(0.96_0.02_75)]"
                      >
                        {child.name}
                      </Link>
                    ))}
                </div>
              ) : (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 text-sm font-semibold text-[oklch(0.18_0.05_14)] border-b border-[oklch(0.93_0.02_75)] tracking-wide hover:bg-[oklch(0.96_0.02_75)]"
                >
                  {link.name}
                </Link>
              )
            )}
            <div className="p-4">
              <a
                href="https://wa.me/919845366475"
                className="flex items-center justify-center gap-2 bg-[oklch(0.33_0.11_14)] text-[oklch(0.98_0.015_75)] px-4 py-3 rounded text-sm font-semibold"
              >
                <MessageCircle className="size-4" />
                WHATSAPP US
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
