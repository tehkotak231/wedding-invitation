'use client'

import { useState, useEffect, useRef } from 'react'

interface Props {
  musicUrl: string
  musicTitle: string
}

export default function MusicPlayer({ musicUrl, musicTitle }: Props) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    audio.volume = 0.4
    audio.loop = true

    const handleCanPlay = () => setReady(true)
    audio.addEventListener('canplaythrough', handleCanPlay)

    // Auto-play on first user interaction
    const tryPlay = () => {
      audio.play().then(() => setPlaying(true)).catch(() => {})
      document.removeEventListener('click', tryPlay)
      document.removeEventListener('touchstart', tryPlay)
    }
    document.addEventListener('click', tryPlay, { once: true })
    document.addEventListener('touchstart', tryPlay, { once: true })

    return () => {
      audio.removeEventListener('canplaythrough', handleCanPlay)
    }
  }, [])

  const toggle = (e: React.MouseEvent) => {
    e.stopPropagation()
    const audio = audioRef.current
    if (!audio) return
    if (playing) {
      audio.pause()
      setPlaying(false)
    } else {
      audio.play().then(() => setPlaying(true)).catch(() => {})
    }
  }

  return (
    <>
      <audio ref={audioRef} src={musicUrl} preload="auto" />
      <div className="fixed bottom-6 left-6 z-50 flex items-center gap-3">
        <button
          onClick={toggle}
          title={playing ? 'Pause musik' : 'Putar musik'}
          className={`w-11 h-11 rounded-full bg-charcoal border border-gold/50 flex items-center justify-center text-gold transition-all shadow-lg hover:scale-110 ${
            playing ? 'music-playing' : ''
          }`}
        >
          {playing ? (
            <span className="text-sm">⏸</span>
          ) : (
            <span className="text-sm">▶</span>
          )}
        </button>

        {/* Music label */}
        <div
          className={`overflow-hidden transition-all duration-500 ${
            playing ? 'max-w-[160px] opacity-100' : 'max-w-0 opacity-0'
          }`}
        >
          <div className="bg-charcoal/90 border border-gold/20 rounded-sm px-3 py-1.5 whitespace-nowrap">
            <p className="font-lato text-xs text-gold/80 truncate max-w-[140px]">🎵 {musicTitle}</p>
          </div>
        </div>
      </div>
    </>
  )
}
