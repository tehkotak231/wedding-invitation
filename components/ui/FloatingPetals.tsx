'use client'

import { useEffect, useState } from 'react'

interface Petal {
  id: number
  left: number
  delay: number
  duration: number
  size: number
  emoji: string
}

const EMOJIS = ['🌸', '🌺', '✨', '🌿', '💮']

export default function FloatingPetals() {
  const [petals, setPetals] = useState<Petal[]>([])

  useEffect(() => {
    const generated = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      left: 5 + Math.random() * 90,
      delay: Math.random() * 10,
      duration: 12 + Math.random() * 10,
      size: 0.8 + Math.random() * 0.8,
      emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
    }))
    setPetals(generated)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="absolute petal opacity-30 select-none"
          style={{
            left: `${petal.left}%`,
            top: '-20px',
            fontSize: `${petal.size}rem`,
            animationDelay: `${petal.delay}s`,
            animationDuration: `${petal.duration}s`,
          }}
        >
          {petal.emoji}
        </div>
      ))}
    </div>
  )
}
