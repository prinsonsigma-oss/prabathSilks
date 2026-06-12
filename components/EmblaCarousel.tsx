'use client'

import useEmblaCarousel from 'embla-carousel-react'
import { useEffect, useState } from 'react'
import { Star } from 'lucide-react'

export default function EmblaCarousel({ testimonials }) {
    const [selectedIndex, setSelectedIndex] = useState(0)
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'start',
  })
  useEffect(() => {
  if (!emblaApi) return

  const autoplay = setInterval(() => {
    emblaApi.scrollNext()
  }, 3000)

  return () => clearInterval(autoplay)
}, [emblaApi])

  useEffect(() => {
  if (!emblaApi) return

  const onSelect = () => {
    setSelectedIndex(emblaApi.selectedScrollSnap())
  }

  emblaApi.on('select', onSelect)
  onSelect()

  return () => {
    emblaApi.off('select', onSelect)
  }
}, [emblaApi])
  

  return (
    <>
    <div className="overflow-hidden" ref={emblaRef}>
      <div className="flex">
        {testimonials.map((t, i) => (
          <div
            key={i}
            className="min-w-full md:min-w-[50%] lg:min-w-[33.333%] px-3"
          >
            <div
              className="bg-white rounded-lg p-6 shadow-sm border h-full"
              style={{ borderColor: 'oklch(0.88 0.025 75)' }}
            >
              <div
                className="text-4xl font-heading leading-none mb-2"
                style={{ color: 'oklch(0.72 0.12 65)' }}
              >
                &ldquo;&ldquo;
              </div>

              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star
                    key={j}
                    className="size-3.5"
                    style={{
                      fill: 'oklch(0.72 0.12 65)',
                      color: 'oklch(0.72 0.12 65)',
                    }}
                  />
                ))}
              </div>

              <p
                className="text-sm leading-relaxed italic mb-4"
                style={{ color: 'oklch(0.45 0.05 14)' }}
              >
                {t.text}
              </p>

              <p
                className="text-xs font-semibold"
                style={{ color: 'oklch(0.33 0.11 14)' }}
              >
                {t.author}
              </p>
            </div>
          </div>
        ))}
      </div>
       <div className="flex justify-center gap-2 mt-6">
      {[0, 1].map((index) => (
        <button
          key={index}
          onClick={() => emblaApi?.scrollTo(index * 3)}
          className="h-2 rounded-full transition-all duration-300"
          style={{
            width: Math.floor(selectedIndex / 3) === index ? '24px' : '8px',
            backgroundColor:
              Math.floor(selectedIndex / 3) === index
                ? 'oklch(0.72 0.12 65)'
                : 'oklch(0.88 0.025 75)',
          }}
        />
      ))}
    </div>
    </div>
    </>
  )
}