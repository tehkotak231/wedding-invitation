'use client'

interface Props {
  groom: { nickname: string; name: string }
  bride: { nickname: string; name: string }
  hashtag: string
  whatsappNumber: string
}

export default function Footer({ groom, bride, hashtag, whatsappNumber }: Props) {
  const shareWhatsApp = () => {
    const url = typeof window !== 'undefined' ? window.location.href : ''
    const text = encodeURIComponent(
      `🌸 Anda diundang ke pernikahan ${groom.nickname} & ${bride.nickname}!\n\n${hashtag}\n\nBuka undangan di: ${url}`
    )
    window.open(`https://wa.me/?text=${text}`, '_blank')
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer
      className="relative bg-charcoal text-cream py-20 px-4 overflow-hidden"
      style={{
        backgroundImage: 'url(https://images.unsplash.com/photo-1519741347686-c1e0aadf4611?w=1920&h=600&fit=crop)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-charcoal/85" />

      <div className="relative z-10 max-w-2xl mx-auto text-center">
        {/* Ornament */}
        <div className="text-gold text-2xl mb-8">✦ ✦ ✦</div>

        {/* Names */}
        <h2 className="font-playfair text-4xl md:text-6xl font-bold text-white mb-2">
          {groom.nickname}
        </h2>
        <p className="font-cormorant text-3xl md:text-4xl text-gold italic my-3">&amp;</p>
        <h2 className="font-playfair text-4xl md:text-6xl font-bold text-white mb-8">
          {bride.nickname}
        </h2>

        {/* Divider */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="h-px flex-1 max-w-24 bg-gold/40" />
          <span className="font-lato text-xs tracking-[0.4em] uppercase text-gold/80">
            {hashtag}
          </span>
          <div className="h-px flex-1 max-w-24 bg-gold/40" />
        </div>

        {/* Quote */}
        <p className="font-cormorant text-lg text-cream/70 italic mb-10 max-w-lg mx-auto">
          "Barakallahu laka wa baraka alaika wa jama'a bainakuma fi khair."
        </p>

        {/* Share button */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <button
            onClick={shareWhatsApp}
            className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-lato text-xs tracking-widest uppercase px-6 py-3 rounded-sm transition-all hover:-translate-y-0.5"
          >
            💬 Bagikan Undangan
          </button>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 border border-gold/40 text-gold hover:bg-gold hover:text-charcoal font-lato text-xs tracking-widest uppercase px-6 py-3 rounded-sm transition-all hover:-translate-y-0.5"
          >
            ↑ Kembali ke Atas
          </button>
        </div>

        {/* Bottom */}
        <div className="border-t border-gold/20 pt-8">
          <p className="font-lato text-xs text-cream/40 tracking-widest">
            Made with ❤️ for {groom.nickname} & {bride.nickname}
          </p>
          <p className="font-lato text-xs text-cream/30 mt-1">
            © 2025 All rights reserved
          </p>
        </div>
      </div>
    </footer>
  )
}
