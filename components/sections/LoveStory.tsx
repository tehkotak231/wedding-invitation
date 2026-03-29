'use client'

import { useScrollAnimation } from '@/lib/useScrollAnimation'

interface StoryItem {
  year: string
  title: string
  description: string
  icon: string
}

interface Props {
  story: StoryItem[]
}

function TimelineItem({ item, index }: { item: StoryItem; index: number }) {
  const { ref, isVisible } = useScrollAnimation()
  const isLeft = index % 2 === 0

  return (
    <div
      ref={ref}
      className={`relative flex items-center gap-4 md:gap-8 mb-12 ${
        isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
      } flex-row transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Content */}
      <div className={`flex-1 ${isLeft ? 'md:text-right' : 'md:text-left'} text-left`}>
        <div className={`glass-card p-6 rounded-sm inline-block w-full md:max-w-sm ${
          isLeft ? 'md:ml-auto' : 'md:mr-auto'
        }`}>
          <p className="font-lato text-xs tracking-[0.4em] uppercase text-gold mb-1">{item.year}</p>
          <h3 className="font-playfair text-xl font-bold text-charcoal mb-2">{item.title}</h3>
          <p className="font-cormorant text-base text-charcoal/70 leading-relaxed">{item.description}</p>
        </div>
      </div>

      {/* Center icon */}
      <div className="flex-shrink-0 relative z-10">
        <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-cream border-2 border-gold/40 flex items-center justify-center text-xl shadow-md">
          {item.icon}
        </div>
      </div>

      {/* Empty space for opposite side on desktop */}
      <div className="flex-1 hidden md:block" />
    </div>
  )
}

export default function LoveStory({ story }: Props) {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation()

  return (
    <section id="story" className="py-24 px-4 bg-cream-dark relative overflow-hidden">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div
          ref={titleRef}
          className={`text-center mb-16 transition-all duration-1000 ${titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <p className="font-lato text-xs tracking-[0.5em] uppercase text-gold mb-4">Love Story</p>
          <h2 className="section-title mb-6">Perjalanan Cinta Kami</h2>
          <div className="gold-divider max-w-xs mx-auto">
            <span className="text-gold text-xl">✦</span>
          </div>
          <p className="font-cormorant text-lg text-charcoal/60 italic mt-6 max-w-md mx-auto">
            Setiap langkah perjalanan ini adalah anugerah yang tak ternilai bagi kami berdua.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Center vertical line — desktop only */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold/30 to-transparent transform -translate-x-1/2" />

          {story.map((item, index) => (
            <TimelineItem key={item.year} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
