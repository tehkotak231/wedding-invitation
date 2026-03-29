import type { Metadata } from "next";
import { Playfair_Display, Cormorant_Garamond, Lato } from "next/font/google";
import "./globals.css";
import weddingData from "@/data/wedding.json";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  variable: "--font-lato",
  weight: ["300", "400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${weddingData.groom.nickname} & ${weddingData.bride.nickname} — Wedding Invitation`,
  description: `Dengan penuh kebahagiaan, kami mengundang Anda untuk hadir dan berbagi kebahagiaan di hari pernikahan ${weddingData.groom.fullName} & ${weddingData.bride.fullName}`,
  keywords: ["pernikahan", "wedding", "undangan", "invitation"],
  openGraph: {
    title: `${weddingData.groom.nickname} & ${weddingData.bride.nickname} — The Wedding`,
    description: `Undangan Pernikahan ${weddingData.groom.fullName} & ${weddingData.bride.fullName}`,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="scroll-smooth">
      <body
        className={`${playfair.variable} ${cormorant.variable} ${lato.variable} font-lato bg-cream`}
      >
        {children}
      </body>
    </html>
  );
}
