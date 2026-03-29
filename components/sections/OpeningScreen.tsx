'use client'

import { useState, useEffect } from 'react'

interface Props {
  guestName: string
  groom: { nickname: string; name: string }
  bride: { nickname: string; name: string }
  akad: { date: string; day: string }
  onOpen: () => void
}

export default function OpeningScreen({ guestName, groom, bride, akad, onOpen }: Props) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 100)
    return () => clearTimeout(timer)
  }, [])

  const formattedDate = new Date(akad.date).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1519741347686-c1e0aadf4611?w=1920&h=1080&fit=crop)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/60 to-charcoal/80" />

      {/* Decorative corners */}
      <div className="absolute top-6 left-6 w-16 h-16 border-l-2 border-t-2 border-gold/60" />
      <div className="absolute top-6 right-6 w-16 h-16 border-r-2 border-t-2 border-gold/60" />
      <div className="absolute bottom-6 left-6 w-16 h-16 border-l-2 border-b-2 border-gold/60" />
      <div className="absolute bottom-6 right-6 w-16 h-16 border-r-2 border-b-2 border-gold/60" />

      {/* Content */}
      <div className="relative z-10 text-center text-white px-8 max-w-2xl mx-auto">
        {/* Ornament top */}
        <div
          className={`transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}
          style={{ transitionDelay: '0.2s' }}
        >
          <div className="text-gold-light text-2xl mb-6">✦ ✦ ✦</div>
        </div>

        {/* Invitation label */}
        <div
          className={`transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          style={{ transitionDelay: '0.4s' }}
        >
          <p className="font-lato text-xs tracking-[0.5em] uppercase text-gold-light mb-4">
            Undangan Pernikahan
          </p>
        </div>

        {/* Guest name */}
        {guestName && (
          <div
            className={`transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            style={{ transitionDelay: '0.5s' }}
          >
            <p className="font-cormorant text-lg md:text-xl italic text-cream-dark mb-6">
              Kepada Yth. <span className="text-gold-light font-semibold">{guestName}</span>
            </p>
          </div>
        )}

        {/* Names */}
        <div
          className={`transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          style={{ transitionDelay: '0.6s' }}
        >
          <h1 className="font-playfair text-5xl md:text-7xl font-bold leading-none mb-2">
            {groom.nickname}
          </h1>
          <p className="font-cormorant text-3xl md:text-4xl italic text-gold-light my-3">&amp;</p>
          <h1 className="font-playfair text-5xl md:text-7xl font-bold leading-none mb-8">
            {bride.nickname}
          </h1>
        </div>

        {/* Date */}
        <div
          className={`transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          style={{ transitionDelay: '0.8s' }}
        >
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/60" />
            <p className="font-lato text-xs tracking-[0.3em] uppercase text-cream-dark whitespace-nowrap">
              {akad.day}, {formattedDate}
            </p>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/60" />
          </div>
        </div>

        {/* CTA Button */}
        <div
          className={`transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          style={{ transitionDelay: '1s' }}
        >
          <button
            onClick={onOpen}
            className="btn-gold group relative overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-3">
              <span>✉</span>
              Buka Undangan
            </span>
          </button>

          <p className="font-cormorant text-sm italic text-white/50 mt-6">
            ~ Dengan penuh cinta & kebahagiaan ~
          </p>
        </div>
      </div>
    </div>
  )
}
