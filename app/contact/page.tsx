'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Phone, Mail, Clock, MapPin, Thermometer, Car, Users } from 'lucide-react'

const contactCards = [
  {
    icon: <Phone className="size-6" />,
    label: 'CALL US',
    lines: ['8277232430', '+91 9071637396'],
    href: 'tel:+918277232430',
  },
  {
    icon: (
      <svg className="size-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
    ),
    label: 'WHATSAPP US',
    lines: ['+91 9071637396', 'Chat with us for quick assistance'],
    href: 'https://wa.me/9071637396',
  },
  {
    icon: <Mail className="size-6" />,
    label: 'EMAIL US',
    lines: ['prabhathsilks@gmail.com', 'We reply within 24 hours'],
    href: 'mailto:prabhathsilks@gmail.com',
  },
  {
    icon: <Clock className="size-6" />,
    label: 'STORE TIMINGS',
    lines: ['9:00 AM – 9:00 PM'],
    href: null,
  },
  {
    icon: <MapPin className="size-6" />,
    label: 'VISIT US',
    lines: ['Behind new Municipal Market Building,Nagarkaate Road,Moodbidri,', 'Karnataka – 574227'],
    href: 'https://maps.google.com/?q=Prabhath+Silks+Moodbidri',
  },
]

const bottomFeatures = [
  { icon: <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 3l2 6h6l-5 4 2 6-5-4-5 4 2-6-5-4h6z"/></svg>, label: '100% Authentic', sub: 'Silks & Fabrics' },
  { icon: <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="9" cy="8" r="3"/><circle cx="15" cy="8" r="3"/><path d="M3 21 C3 15 21 15 21 21"/></svg>, label: 'Trusted by', sub: 'Generations' },
  { icon: <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="8" r="4"/><path d="M4 20 C4 15 20 15 20 20"/><path d="M16 8 l2 2 4-4"/></svg>, label: 'Personalized', sub: 'Customer Service' },
  { icon: <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 12l7 7L21 5"/></svg>, label: 'Easy Returns &', sub: 'Exchange' },
  { icon: <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="6" width="18" height="14" rx="2"/><path d="M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/><path d="M9 12h6"/></svg>, label: 'Secure &', sub: 'Convenient Shopping' },
]

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">

        {/* Hero */}
       <section
  className="relative overflow-hidden min-h-[600px] flex items-center"
  style={{ backgroundColor: 'oklch(0.98 0.015 75)' }}
>
  {/* Background Image */}
  <Image
    src="/images/about.png"
    alt="Prabhath Silks Showroom"
    fill
    priority
    className="object-cover object-[center_22%] opacity-70 md:opacity-100"
  />

  {/* Content Overlay */}
  <div className="relative z-10 max-w-7xl mx-auto w-full px-6 lg:px-14">
    <div className="max-w-xl">

      <p
        className="text-l tracking-[0.3em] font-semibold uppercase mb-3"
        style={{ color: 'oklch(0.72 0.12 65)' }}
      >
        CONTACT US
      </p>

      <h1
        className="font-heading text-4xl md:text-5xl font-bold mb-4"
        style={{ color: 'oklch(0.33 0.11 14)' }}
      >
        We are here to help you
      </h1>

      <p
        className="text-l leading-relaxed mb-3 text-black sm:text-[oklch(0.45_0.05_14)]"
      >
        Have a question or need assistance? Our team is always happy to help you
        find the perfect outfit.
      </p>

      <p
        className="text-l leading-relaxed mb-6 text-black sm:text-[oklch(0.45_0.05_14)]"
      >
        Visit our showroom or reach out to us directly for personalized support
        and styling guidance.
      </p>

      <a
        href="https://wa.me/9071637396"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded text-sm font-semibold text-white"
        style={{ backgroundColor: 'oklch(0.33 0.11 14)' }}
      >
        GET PERSONAL ASSISTANCE
      </a>

    </div>
  </div>
</section>

        {/* Contact Cards */}
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {contactCards.map((card) => (
                <div key={card.label} className="flex flex-col items-center text-center p-5 rounded-lg border shadow-sm hover:shadow-md transition-shadow" style={{ borderColor: 'oklch(0.88 0.025 75)' }}>
                  <div className="size-14 rounded-full flex items-center justify-center mb-3" style={{ backgroundColor: 'oklch(0.33 0.11 14)', color: 'oklch(0.98 0.015 75)' }}>
                    {card.icon}
                  </div>
                  <p className="font-heading font-bold text-xl tracking-wider mb-2" style={{ color: 'oklch(0.33 0.11 14)' }}>{card.label}</p>
                  {card.lines.map((line, i) =>
                    card.href && i === 0 ? (
                      <a key={i} href={card.href} className="text-l leading-relaxed hover:underline" style={{ color: 'oklch(0.45 0.05 14)' }}>{line}</a>
                    ) : (
                      <p key={i} className="text-m leading-relaxed" style={{ color: 'oklch(0.55 0.04 14)' }}>{line}</p>
                    )
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Form + Showroom */}
        <section className="py-12" style={{ backgroundColor: 'oklch(0.98 0.015 75)' }}>
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

              {/* Contact Form */}
              <div>
                <h2 className="font-heading text-xl font-bold uppercase mb-2" style={{ color: 'oklch(0.18 0.05 14)' }}>
                  SEND US A MESSAGE
                </h2>
                <div className="h-px w-16 mb-6" style={{ backgroundColor: 'oklch(0.72 0.12 65)' }}></div>

                {submitted ? (
                  <div className="rounded-lg p-8 text-center border" style={{ borderColor: 'oklch(0.72 0.12 65)', backgroundColor: 'oklch(0.96 0.03 70)' }}>
                    <div className="size-14 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: 'oklch(0.33 0.11 14)', color: 'oklch(0.72 0.12 65)' }}>
                      <svg className="size-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg>
                    </div>
                    <h3 className="font-heading text-lg font-bold mb-2" style={{ color: 'oklch(0.33 0.11 14)' }}>Message Sent!</h3>
                    <p className="text-sm" style={{ color: 'oklch(0.45 0.05 14)' }}>Thank you for reaching out. We will get back to you within 24 hours.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="name" className="sr-only">Your Name</label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          placeholder="Your Name"
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded border text-sm focus:outline-none focus:ring-2 transition-shadow"
                          style={{ borderColor: 'oklch(0.88 0.025 75)', backgroundColor: 'white', '--tw-ring-color': 'oklch(0.72 0.12 65)' } as React.CSSProperties}
                        />
                      </div>
                      <div>
                        <label htmlFor="phone" className="sr-only">Phone Number</label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          placeholder="Phone Number"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded border text-sm focus:outline-none focus:ring-2 transition-shadow"
                          style={{ borderColor: 'oklch(0.88 0.025 75)', backgroundColor: 'white', '--tw-ring-color': 'oklch(0.72 0.12 65)' } as React.CSSProperties}
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="email" className="sr-only">Email Address</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded border text-sm focus:outline-none focus:ring-2 transition-shadow"
                        style={{ borderColor: 'oklch(0.88 0.025 75)', backgroundColor: 'white', '--tw-ring-color': 'oklch(0.72 0.12 65)' } as React.CSSProperties}
                      />
                    </div>
                    <div>
                      <label htmlFor="subject" className="sr-only">Subject</label>
                      <input
                        id="subject"
                        name="subject"
                        type="text"
                        placeholder="Subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded border text-sm focus:outline-none focus:ring-2 transition-shadow"
                        style={{ borderColor: 'oklch(0.88 0.025 75)', backgroundColor: 'white', '--tw-ring-color': 'oklch(0.72 0.12 65)' } as React.CSSProperties}
                      />
                    </div>
                    <div>
                      <label htmlFor="message" className="sr-only">Your Message</label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        placeholder="Your Message"
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded border text-sm focus:outline-none focus:ring-2 transition-shadow resize-none"
                        style={{ borderColor: 'oklch(0.88 0.025 75)', backgroundColor: 'white', '--tw-ring-color': 'oklch(0.72 0.12 65)' } as React.CSSProperties}
                      />
                    </div>
                    <button
                      type="submit"
                      className="flex items-center justify-center gap-2 px-6 py-3 rounded text-sm font-bold tracking-wide transition-opacity hover:opacity-90 w-fit"
                      style={{ backgroundColor: 'oklch(0.33 0.11 14)', color: 'oklch(0.98 0.015 75)' }}
                    >
                      SEND MESSAGE
                      <svg className="size-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z"/></svg>
                    </button>
                  </form>
                )}
              </div>

              {/* Showroom details */}
              <div>
                <h2 className="font-heading text-xl font-bold uppercase mb-2" style={{ color: 'oklch(0.18 0.05 14)' }}>
                  VISIT OUR SHOWROOM
                </h2>
                <div className="h-px w-16 mb-6" style={{ backgroundColor: 'oklch(0.72 0.12 65)' }}></div>
                <div className="relative rounded-lg overflow-hidden mb-5" style={{ aspectRatio: '16/10' }}>
                  <Image src="/images/AC.png" alt="Prabhath Silks spacious showroom interior" fill className="object-cover" />
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { icon: <Thermometer className="size-10" />, label: 'Centralised', sub: 'AC Showroom' },
                    { icon: <Car className="size-10" />, label: 'Ample', sub: 'Car Parking' },
                    { icon: <Users className="size-10" />, label: 'Spacious &', sub: 'Family Friendly' },
                  ].map((f) => (
                    <div key={f.label} className="flex flex-col items-center text-center gap-1 p-3 rounded border" style={{ borderColor: 'oklch(0.88 0.025 75)', backgroundColor: 'white' }}>
                      <div style={{ color: 'oklch(0.72 0.12 65)' }}>{f.icon}</div>
                      <p className="font-semibold text-xl" style={{ color: 'oklch(0.33 0.11 14)' }}>{f.label}</p>
                      <p className="text-l" style={{ color: 'oklch(0.55 0.04 14)' }}>{f.sub}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="pb-14" style={{ backgroundColor: 'oklch(0.98 0.015 75)' }}>
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="font-heading text-xl font-bold uppercase mb-2" style={{ color: 'oklch(0.18 0.05 14)' }}>
              FIND US HERE
            </h2>
            <div className="flex items-center gap-2 mb-6">
              <div className="h-px w-10" style={{ backgroundColor: 'oklch(0.72 0.12 65)' }}></div>
              <span style={{ color: 'oklch(0.72 0.12 65)' }}>✦</span>
            </div>
            <div className="rounded-lg overflow-hidden shadow-md border" style={{ borderColor: 'oklch(0.88 0.025 75)' }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3883.953043905748!2d74.99189!3d13.06842!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bbca4c6a2a9baad%3A0x8a2efb8e8ab3b5e5!2sMoodbidri%2C+Karnataka+574227!5e0!3m2!1sen!2sin!4v1698000000000!5m2!1sen!2sin"
                width="100%"
                height="400"
                style={{ border: 0, display: 'block' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Prabhath Silks location on Google Maps"
              />
            </div>
            <div className="mt-4 flex items-center justify-between flex-wrap gap-3">
              <div>
                <p className="font-heading font-bold text-sm" style={{ color: 'oklch(0.33 0.11 14)' }}>Prabhath Silks</p>
                <p className="text-xs mt-0.5" style={{ color: 'oklch(0.55 0.04 14)' }}>Opp. Bus Stand, Moodbidri, Karnataka 574227</p>
              </div>
              <a
                href="https://share.google/ljBjEhltzZkkRIO1I"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded text-xs font-bold tracking-wide transition-opacity hover:opacity-90"
                style={{ backgroundColor: 'oklch(0.72 0.12 65)', color: 'oklch(0.18 0.05 14)' }}
              >
                <MapPin className="size-3.5" />
                GET DIRECTIONS
              </a>
            </div>
          </div>
        </section>

        {/* Bottom features strip */}
        <section className="py-8" style={{ backgroundColor: 'oklch(0.33 0.11 14)' }}>
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {bottomFeatures.map((f, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="shrink-0" style={{ color: 'oklch(0.72 0.12 65)' }}>{f.icon}</div>
                  <div>
                    <p className="text-l font-bold" style={{ color: 'oklch(0.98 0.015 75)' }}>{f.label}</p>
                    <p className="text-m" style={{ color: 'oklch(0.72 0.12 65)' }}>{f.sub}</p>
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
