"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import OpeningScreen from "@/components/sections/OpeningScreen";
import Navbar from "@/components/ui/Navbar";
import CoupleSection from "@/components/sections/CoupleSection";
import EventSection from "@/components/sections/EventSection";
import Gallery from "@/components/sections/Gallery";
import LoveStory from "@/components/sections/LoveStory";
import Footer from "@/components/sections/Footer";
import MusicPlayer from "@/components/ui/MusicPlayer";
import FloatingPetals from "@/components/ui/FloatingPetals";
import weddingData from "@/data/wedding.json";

function WeddingContent() {
  const searchParams = useSearchParams();
  const guestName = searchParams.get("to") || "";
  const [isOpened, setIsOpened] = useState(false);

  useEffect(() => {
    if (isOpened) {
      document.body.style.overflow = "auto";
    } else {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpened]);

  return (
    <>
      {!isOpened && (
        <OpeningScreen
          guestName={guestName}
          groom={weddingData.groom}
          bride={weddingData.bride}
          akad={weddingData.akad}
          onOpen={() => setIsOpened(true)}
        />
      )}

      {isOpened && (
        <main className="relative">
          <FloatingPetals />
          <MusicPlayer
            musicUrl={weddingData.music.url}
            musicTitle={weddingData.music.title}
          />
          <Navbar groom={weddingData.groom} bride={weddingData.bride} />

          {/* Hero Banner */}
          <section
            id="home"
            className="hero-bg relative min-h-screen flex items-center justify-center"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1519741347686-c1e0aadf4611?w=1920&h=1080&fit=crop)",
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/70" />
            <div className="relative z-10 text-center text-white px-4">
              <p className="font-lato text-sm tracking-[0.4em] uppercase mb-6 text-gold-light opacity-90">
                — Undangan Pernikahan —
              </p>
              {guestName && (
                <p className="font-cormorant text-xl md:text-2xl mb-4 text-cream-dark italic">
                  Kepada Yth. {guestName}
                </p>
              )}
              <h1 className="font-playfair text-5xl md:text-7xl lg:text-8xl font-bold mb-4 leading-none">
                {weddingData.groom.nickname}
              </h1>
              <div className="flex items-center justify-center gap-4 my-4">
                <div className="h-px w-16 bg-gold-light" />
                <span className="font-cormorant text-3xl md:text-4xl italic text-gold-light">
                  &amp;
                </span>
                <div className="h-px w-16 bg-gold-light" />
              </div>
              <h1 className="font-playfair text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-none">
                {weddingData.bride.nickname}
              </h1>
              <p className="font-lato text-sm tracking-[0.3em] uppercase text-cream-dark mb-2">
                {weddingData.akad.day},{" "}
                {new Date(weddingData.akad.date).toLocaleDateString("id-ID", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
              <p className="font-cormorant text-lg text-gold-light italic">
                {weddingData.hashtag}
              </p>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/70">
              <span className="font-lato text-xs tracking-widest uppercase">
                Scroll
              </span>
              <div className="w-px h-12 bg-gradient-to-b from-white/70 to-transparent animate-pulse" />
            </div>
          </section>

          <CoupleSection groom={weddingData.groom} bride={weddingData.bride} />
          <EventSection akad={weddingData.akad} resepsi={weddingData.resepsi} />
          <Gallery photos={weddingData.gallery} />
          <LoveStory story={weddingData.loveStory} />
          <Footer
            groom={weddingData.groom}
            bride={weddingData.bride}
            hashtag={weddingData.hashtag}
            whatsappNumber={weddingData.whatsappNumber}
          />
        </main>
      )}
    </>
  );
}

export default function Home() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-charcoal flex items-center justify-center">
          <div className="text-gold-light font-playfair text-2xl animate-pulse">
            ✦
          </div>
        </div>
      }
    >
      <WeddingContent />
    </Suspense>
  );
}
