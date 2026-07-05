'use client';
import { useState } from "react";
import Link from 'next/link'
import Image from 'next/image'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import ComingSoonModal from "@/app/comingsoon/page";

export function Footer() {
  const [openModal, setOpenModal] = useState(false);
  return (
    <footer className="bg-[oklch(0.22_0.08_14)] text-[oklch(0.85_0.03_75)]">
      <div className="max-w-7xl mx-auto px-4 pt-12 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 ">
              <Link href="/" className="flex items-center gap-3 shrink-0">

                <Image
                  src="/images/logo.png"
                  alt="logo"
                  width={120}
                  height={120}
                  className="object-contain"
                />


              </Link>

            </div>
            <p className="text-xs leading-relaxed text-[oklch(0.75_0.03_75)]">
              Celebrating 50 Years of Trust, Tradition &amp; Timeless Elegance.
            </p>
            <div className="flex items-center gap-3">
              {[
                { href: 'https://facebook.com', label: 'Facebook', icon: <svg className="size-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg> },
                { href: 'https://instagram.com', label: 'Instagram', icon: <svg className="size-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg> },
                { href: 'https://wa.me/919071637396', label: 'WhatsApp', icon: <svg className="size-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg> },
                { href: 'https://youtube.com', label: 'YouTube', icon: <svg className="size-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg> },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="size-8 rounded-full border border-[oklch(0.72_0.12_65)] flex items-center justify-center text-[oklch(0.72_0.12_65)] hover:bg-[oklch(0.72_0.12_65)] hover:text-[oklch(0.22_0.08_14)] transition-colors"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-[oklch(0.98_0.015_75)] font-semibold text-sm mb-4 uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2">
              {[
                { name: 'Home', href: '/' },
                { name: 'About Us', href: '/about' },
                { name: 'Collections', href: '/collections' },
                { name: '50 Years Journey', href: '/50-years-journey' },
                { name: 'Gallery', href: '/gallery' },
                { name: 'Testimonials', href: '/testimonials' },
                { name: 'Contact Us', href: '/contact' },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-xs text-[oklch(0.75_0.03_75)] hover:text-[oklch(0.72_0.12_65)] transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Collections */}
          <div>
            <h3 className="font-heading text-[oklch(0.98_0.015_75)] font-semibold text-sm mb-4 uppercase tracking-wider">
              Collections
            </h3>
            <ul className="flex flex-col gap-2">
              {[
                'Wedding Collection',
                'Sarees Collection',
                'Ethnic Wear Collection',
                "Women's Wear Collection",
                "Men's Wear Collection",
                'Kids Wear Collection',
              ].map((name) => (
                <li key={name}>
                  <button
                    onClick={() => setOpenModal(true)}
                    className="text-xs text-[oklch(0.75_0.03_75)] hover:text-[oklch(0.72_0.12_65)] transition-colors text-left"
                  >
                    {name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading text-[oklch(0.98_0.015_75)] font-semibold text-sm mb-4 uppercase tracking-wider">
              Contact Us
            </h3>
            <ul className="flex flex-col gap-3">
              <li className="flex items-start gap-2">
                <MapPin className="size-3.5 text-[oklch(0.72_0.12_65)] mt-0.5 shrink-0" />
                <span className="text-xs text-[oklch(0.75_0.03_75)] leading-relaxed">
                  Prabhath Silks<br />Behind new Municipal Market Building,Nagarkaate Road,Moodbidri,<br />Karnataka – 574227
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="size-3.5 text-[oklch(0.72_0.12_65)] shrink-0" />
                <a href="tel:+918258236475" className="text-xs text-[oklch(0.75_0.03_75)] hover:text-[oklch(0.72_0.12_65)] transition-colors">
                  8277232430
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="size-3.5 text-[oklch(0.72_0.12_65)] shrink-0" />
                <a href="https://wa.me/919071637396" className="text-xs text-[oklch(0.75_0.03_75)] hover:text-[oklch(0.72_0.12_65)] transition-colors">
                  +919071637396
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="size-3.5 text-[oklch(0.72_0.12_65)] shrink-0" />
                <a href="mailto:prabhathsilks@gmail.com" className="text-xs text-[oklch(0.75_0.03_75)] hover:text-[oklch(0.72_0.12_65)] transition-colors">
                  prabhathsilks@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="size-3.5 text-[oklch(0.72_0.12_65)] shrink-0" />
                <span className="text-xs text-[oklch(0.75_0.03_75)]">9:00 AM – 9:00 PM</span>
              </li>
            </ul>
          </div>

          {/* Visit Us */}
          <div>
            <h3 className="font-heading text-[oklch(0.98_0.015_75)] font-semibold text-sm mb-4 uppercase tracking-wider">
              Visit Us
            </h3>
            <div className="rounded overflow-hidden mb-3 group relative">

              <a
                href="https://www.google.com/local/place/fid/0x3ba4aaec021c846b:0xbfafe7f4370f232/photosphere?iu=https://lh3.googleusercontent.com/gps-cs-s/APNQkAHsHAdL5yO6f8_2CN6j6N9wuG54fgj-ZXX9jDGbq6uhi5NEwydG40pqsyx1cLbG8bEc6_NV__JUVuwADnnbQwicnX5jibOnIsDA805BWP_mcntvE1Yv8oFm_AlBr8yb67WqjEgK%3Dw160-h106-k-no-pi-20-ya192.11539-ro-0-fo100&ik=CAoSFkNJSE0wb2dLRUlDQWdJQzE4Tm5ZWXc%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >

                {/* Image */}
                <img
                  src="/images/foot.png"
                  alt="360 View"
                  className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                  <span className="text-white font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300 tracking-wide">
                    VIEW MORE
                  </span>
                </div>

              </a>
            </div>
            <a
              href="https://share.google/ljBjEhltzZkkRIO1I "
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[oklch(0.72_0.12_65)] text-[oklch(0.18_0.05_14)] px-3 py-2 rounded text-xs font-bold hover:bg-[oklch(0.68_0.11_65)] transition-colors w-full"
            >
              <MapPin className="size-3.5" />
              GET DIRECTIONS
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-6 border-t border-[oklch(0.30_0.09_14)] flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-[oklch(0.60_0.03_75)]">
            &copy; 2026 VisionFlow Technologies. All Rights Reserved.
          </p>
          <p className="text-xs text-[oklch(0.60_0.03_75)]">
            {/* Designed with <span className="text-[oklch(0.55_0.2_20)]">♥</span> for our valued customers */}
            Designed by VisionFlow Technologies
          </p>
        </div>
      </div>
      <ComingSoonModal
        open={openModal}
        onClose={() => setOpenModal(false)}
      />
    </footer>
  )
}
