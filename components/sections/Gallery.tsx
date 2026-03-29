'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { useScrollAnimation } from '@/lib/useScrollAnimation'

interface Photo {
  id: number
  src: string
  thumb: string
  caption: string
}

interface Props {
  photos: Photo[]
}

function PhotoItem({ photo, index, onClick }: { photo: Photo; index: number; onClick: () => void }) {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
      style={{ transitionDelay: `${(index % 3) * 100}ms` }}
    >
      <button
        onClick={onClick}
        className="group relative w-full aspect-[4/3] overflow-hidden rounded-sm block focus:outline-none"
      >
        <Image
          src={photo.thumb}
          alt={photo.caption}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          unoptimized
        />
        <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/50 transition-all duration-500 flex items-center justify-center">
          <div className="text-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-75 group-hover:scale-100 text-center">
            <div className="text-3xl mb-2">🔍</div>
            <p className="font-cormorant text-sm italic">{photo.caption}</p>
          </div>
        </div>
      </button>
    </div>
  )
}

export default function Gallery({ photos }: Props) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation()

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return
      if (e.key === 'Escape') setLightboxIndex(null)
      if (e.key === 'ArrowRight') setLightboxIndex((i) => (i! + 1) % photos.length)
      if (e.key === 'ArrowLeft') setLightboxIndex((i) => (i! - 1 + photos.length) % photos.length)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [lightboxIndex, photos.length])

  return (
    <section id="gallery" className="py-24 px-4 bg-warm-white">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div
          ref={titleRef}
          className={`text-center mb-12 transition-all duration-1000 ${titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <p className="font-lato text-xs tracking-[0.5em] uppercase text-gold mb-4">Galeri Foto</p>
          <h2 className="section-title mb-6">Momen Indah Bersama</h2>
          <div className="gold-divider max-w-xs mx-auto">
            <span className="text-gold text-xl">✦</span>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {photos.map((photo, index) => (
            <PhotoItem
              key={photo.id}
              photo={photo}
              index={index}
              onClick={() => setLightboxIndex(index)}
            />
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="lightbox-overlay"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            className="absolute top-4 right-4 text-white/70 hover:text-white text-3xl z-10 transition-colors"
            onClick={() => setLightboxIndex(null)}
          >
            ✕
          </button>
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white text-4xl z-10 transition-colors"
            onClick={(e) => {
              e.stopPropagation()
              setLightboxIndex((i) => (i! - 1 + photos.length) % photos.length)
            }}
          >
            ‹
          </button>
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white text-4xl z-10 transition-colors"
            onClick={(e) => {
              e.stopPropagation()
              setLightboxIndex((i) => (i! + 1) % photos.length)
            }}
          >
            ›
          </button>

          <div
            className="relative max-w-4xl max-h-[85vh] w-full mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full" style={{ paddingBottom: '66.67%' }}>
              <Image
                src={photos[lightboxIndex].src}
                alt={photos[lightboxIndex].caption}
                fill
                className="object-contain"
                unoptimized
              />
            </div>
            <p className="text-center text-white/70 font-cormorant italic text-lg mt-4">
              {photos[lightboxIndex].caption}
            </p>
            <p className="text-center text-white/40 font-lato text-xs mt-2">
              {lightboxIndex + 1} / {photos.length}
            </p>
          </div>
        </div>
      )}
    </section>
  )
}
