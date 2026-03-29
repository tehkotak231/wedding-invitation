"use client";

import { useState, useEffect } from "react";
import { useScrollAnimation } from "@/lib/useScrollAnimation";

interface EventData {
  date: string;
  day: string;
  time: string;
  venue: string;
  address: string;
  mapsUrl: string;
  mapsLink: string;
}

interface Props {
  akad: EventData;
  resepsi: EventData;
}

// function CountdownTimer({ targetDate }: { targetDate: string }) {
//   const [timeLeft, setTimeLeft] = useState({
//     days: 1,
//     hours: 1,
//     minutes: 0,
//     seconds: 0,
//   });

//   useEffect(() => {
//     const calculate = () => {
//       const target = new Date(targetDate + "T08:00:00").getTime();
//       const now = new Date().getTime();
//       const diff = target - now;

//       if (diff <= 0) {
//         setTimeLeft({ days: 1, hours: 2, minutes: 50, seconds: 0 });
//         return;
//       }

//       setTimeLeft({
//         days: Math.floor(diff / (1000 * 60 * 60 * 24)),
//         hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
//         minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
//         seconds: Math.floor((diff % (1000 * 60)) / 1000),
//       });
//     };

//     calculate();
//     const interval = setInterval(calculate, 1000);
//     return () => clearInterval(interval);
//   }, [targetDate]);

//   const units = [
//     { value: timeLeft.days, label: "Hari" },
//     { value: timeLeft.hours, label: "Jam" },
//     { value: timeLeft.minutes, label: "Menit" },
//     { value: timeLeft.seconds, label: "Detik" },
//   ];

//   return (
//     <div className="py-12 px-4">
//       <p className="font-lato text-xs tracking-[0.5em] uppercase text-gold text-center mb-8">
//         Menuju Hari Bahagia
//       </p>
//       <div className="flex justify-center gap-4 md:gap-8">
//         {units.map(({ value, label }) => (
//           <div key={label} className="text-center">
//             <div className="bg-charcoal text-cream w-16 md:w-24 h-16 md:h-24 flex items-center justify-center rounded-sm border border-gold/30 mb-2">
//               <span className="font-playfair text-2xl md:text-4xl font-bold text-gold">
//                 {String(value).padStart(2, "0")}
//               </span>
//             </div>
//             <p className="font-lato text-xs tracking-widest uppercase text-charcoal/60">
//               {label}
//             </p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

function EventCard({
  event,
  type,
  delay = 0,
}: {
  event: EventData;
  type: string;
  delay?: number;
}) {
  const { ref, isVisible } = useScrollAnimation();
  const formattedDate = new Date(event.date).toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="glass-card p-8 md:p-10 rounded-sm text-center">
        <div className="text-3xl mb-4">{type === "Akad" ? "🕌" : "💒"}</div>
        <p className="font-lato text-xs tracking-[0.4em] uppercase text-gold mb-3">
          {type}
        </p>
        <h3 className="font-playfair text-2xl md:text-3xl font-bold text-charcoal mb-2">
          {event.venue}
        </h3>
        <p className="font-cormorant text-lg text-charcoal/60 italic mb-6">
          {event.address}
        </p>

        <div className="border-t border-gold/20 pt-6 space-y-2">
          <p className="font-lato text-sm text-charcoal font-medium">
            {formattedDate}
          </p>
          <p className="font-cormorant text-xl text-gold font-semibold">
            {event.time}
          </p>
        </div>

        <a
          href={event.mapsLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 font-lato text-xs tracking-widest uppercase text-gold border border-gold/40 px-5 py-2.5 hover:bg-gold hover:text-white transition-all duration-300 rounded-sm"
        >
          <span>📍</span> Lihat Peta
        </a>
      </div>

      {/* Map embed */}
      <div className="mt-4 rounded-sm overflow-hidden shadow-md h-52">
        <iframe
          src={event.mapsUrl}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title={`Peta ${event.venue}`}
        />
      </div>
    </div>
  );
}

export default function EventSection({ akad, resepsi }: Props) {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation();

  return (
    <section
      id="event"
      className="py-24 px-4 bg-cream-dark relative overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "radial-gradient(circle, #C9A84C 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="max-w-5xl mx-auto relative">
        {/* Header */}
        <div
          ref={titleRef}
          className={`text-center mb-6 transition-all duration-1000 ${titleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p className="font-lato text-xs tracking-[0.5em] uppercase text-gold mb-4">
            Tanggal & Lokasi
          </p>
          <h2 className="section-title mb-6">Detail Acara</h2>
          <div className="gold-divider max-w-xs mx-auto">
            <span className="text-gold text-xl">✦</span>
          </div>
        </div>

        {/* Countdown */}
        {/* <CountdownTimer targetDate={akad.date} /> */}

        {/* Event Cards */}
        <div className="grid md:grid-cols-2 gap-8 mt-8">
          <EventCard event={akad} type="Akad" delay={0} />
          <EventCard event={resepsi} type="Resepsi" delay={200} />
        </div>
      </div>
    </section>
  );
}
