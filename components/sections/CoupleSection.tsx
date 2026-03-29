'use client'

import Image from 'next/image'
import { useScrollAnimation } from '@/lib/useScrollAnimation'

interface Person {
  name: string
  fullName: string
  nickname: string
  father: string
  mother: string
  photo: string
  instagram: string
}

interface Props {
  groom: Person
  bride: Person
}

function PersonCard({ person, delay = 0 }: { person: Person; delay?: number }) {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <div
      ref={ref}
      className={`text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Photo frame */}
      <div className="relative inline-block mb-6">
        <div className="w-52 h-52 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-gold/30 shadow-xl relative">
          <Image
            src={person.photo}
            alt={person.name}
            fill
            className="object-cover"
            unoptimized
          />
        </div>
        {/* Gold ring decoration */}
        <div className="absolute -inset-3 rounded-full border border-gold/20" />
        <div className="absolute -inset-6 rounded-full border border-gold/10" />
      </div>

      <p className="font-lato text-xs tracking-[0.4em] uppercase text-gold mb-2">
        {person.instagram}
      </p>
      <h3 className="font-playfair text-3xl md:text-4xl font-bold text-charcoal mb-1">
        {person.nickname}
      </h3>
      <p className="font-cormorant text-lg text-charcoal/70 italic mb-4">
        {person.fullName}
      </p>

      <div className="space-y-1">
        <p className="font-lato text-sm text-charcoal/60">Putra dari</p>
        <p className="font-cormorant text-base text-charcoal font-medium">{person.father}</p>
        <p className="font-lato text-sm text-charcoal/60">&</p>
        <p className="font-cormorant text-base text-charcoal font-medium">{person.mother}</p>
      </div>
    </div>
  )
}

export default function CoupleSection({ groom, bride }: Props) {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation()

  return (
    <section id="couple" className="py-24 px-4 bg-warm-white relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-blush/20 -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-gold/5 translate-x-1/3 translate-y-1/3" />

      <div className="max-w-5xl mx-auto relative">
        {/* Section Header */}
        <div
          ref={titleRef}
          className={`text-center mb-16 transition-all duration-1000 ${titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <p className="font-lato text-xs tracking-[0.5em] uppercase text-gold mb-4">Mempelai</p>
          <h2 className="section-title mb-6">Dua Hati yang Bersatu</h2>
          <div className="gold-divider max-w-xs mx-auto">
            <span className="text-gold text-xl">✦</span>
          </div>
          <p className="font-cormorant text-lg text-charcoal/60 italic mt-6 max-w-lg mx-auto">
            "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri supaya kamu cenderung dan merasa tenteram kepadanya."
          </p>
          <p className="font-lato text-xs text-gold mt-2">— QS. Ar-Rum: 21 —</p>
        </div>

        {/* Couple Cards */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-20">
          <PersonCard person={groom} delay={0} />

          {/* And separator */}
          <div className="flex flex-col items-center gap-3">
            <div className="h-16 w-px bg-gradient-to-b from-transparent via-gold/40 to-transparent hidden md:block" />
            <span className="font-playfair text-5xl md:text-6xl text-gold italic">&amp;</span>
            <div className="h-16 w-px bg-gradient-to-b from-transparent via-gold/40 to-transparent hidden md:block" />
          </div>

          <PersonCard person={bride} delay={200} />
        </div>
      </div>
    </section>
  )
}
