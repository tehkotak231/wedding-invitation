# 💍 Wedding Invitation — Raka & Tasya

Website undangan pernikahan modern, elegan, dan responsif dibangun dengan **Next.js 14 (App Router)** dan **Tailwind CSS**.

---

## ✨ Fitur

| Fitur | Keterangan |
|---|---|
| 🎭 Opening Screen | Halaman pembuka dengan animasi & tombol "Buka Undangan" |
| 👫 Profil Mempelai | Foto, nama lengkap, dan orang tua |
| 📅 Detail Acara | Info akad & resepsi + embed Google Maps |
| ⏱️ Countdown Timer | Hitung mundur real-time menuju hari H |
| 🖼️ Galeri Foto | Grid foto dengan lightbox (klik untuk preview besar) |
| 💑 Love Story | Timeline perjalanan cinta |
| 📝 RSVP | Form konfirmasi kehadiran + ucapan |
| 💌 Buku Tamu | Tampilkan ucapan dari tamu |
| 🎁 Gift Digital | Info rekening bank + copy nomor rekening |
| 🎵 Background Music | Auto-play musik + tombol play/pause |
| 🌸 Floating Petals | Animasi kelopak bunga melayang |
| 📤 Share WhatsApp | Tombol berbagi undangan via WhatsApp |
| 👤 Nama Tamu di URL | `/?to=NamaTamu` tampilkan nama di halaman |
| 📱 Fully Responsive | Mobile-first design |

---

## 🗂️ Struktur Folder

```
wedding-invitation/
├── app/
│   ├── layout.tsx          # Root layout + Google Fonts + SEO metadata
│   ├── page.tsx            # Main page (App Router)
│   └── globals.css         # Global styles + custom utilities
├── components/
│   ├── sections/
│   │   ├── OpeningScreen.tsx   # Halaman pembuka
│   │   ├── CoupleSection.tsx   # Profil mempelai
│   │   ├── EventSection.tsx    # Akad, resepsi & countdown
│   │   ├── Gallery.tsx         # Grid galeri + lightbox
│   │   ├── LoveStory.tsx       # Timeline love story
│   │   ├── RSVP.tsx            # Form konfirmasi tamu
│   │   ├── Wishes.tsx          # Daftar ucapan tamu
│   │   ├── GiftSection.tsx     # Rekening bank + copy
│   │   └── Footer.tsx          # Footer + share WhatsApp
│   └── ui/
│       ├── Navbar.tsx          # Navigasi sticky
│       ├── MusicPlayer.tsx     # Background music player
│       └── FloatingPetals.tsx  # Animasi kelopak bunga
├── data/
│   └── wedding.json        # 📝 EDIT FILE INI untuk mengubah konten
├── lib/
│   └── useScrollAnimation.ts   # Custom hook IntersectionObserver
├── public/                 # Aset statis (foto, dll.)
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
├── vercel.json
└── package.json
```

---

## 🚀 Cara Menjalankan (Development)

### Prasyarat
- **Node.js** v18 atau lebih baru
- **npm** atau **yarn** atau **pnpm**

### Langkah-langkah

```bash
# 1. Clone atau download project
git clone https://github.com/username/wedding-invitation.git
cd wedding-invitation

# 2. Install dependencies
npm install

# 3. Jalankan development server
npm run dev

# 4. Buka di browser
# http://localhost:3000
```

### Test fitur nama tamu via URL:
```
http://localhost:3000/?to=Budi+Santoso
```

---

## ✏️ Cara Mengubah Konten

Semua data konten ada di satu file: **`data/wedding.json`**

```json
{
  "groom": {
    "name": "Nama Pengantin Pria",
    "nickname": "Nickname",
    "fullName": "Nama Lengkap, S.T.",
    "father": "Bpk. Nama Ayah",
    "mother": "Ibu Nama Ibu",
    "photo": "URL foto / path lokal",
    "instagram": "@username"
  },
  "bride": { ... },
  "akad": {
    "date": "2025-09-20",       ← Format YYYY-MM-DD
    "time": "08:00 WIB",
    "venue": "Nama Tempat",
    "mapsUrl": "URL embed Google Maps"
  },
  "resepsi": { ... },
  "gallery": [
    { "id": 1, "src": "...", "thumb": "...", "caption": "..." }
  ],
  "loveStory": [
    { "year": "2018", "title": "Judul", "description": "...", "icon": "✨" }
  ],
  "bankAccounts": [
    { "bank": "BCA", "accountNumber": "123456", "accountName": "Nama" }
  ],
  "music": { "url": "URL file mp3", "title": "Judul Lagu" },
  "hashtag": "#HashtagPernikahan",
  "whatsappNumber": "6281234567890"
}
```

### Cara upload foto sendiri:
1. Taruh foto di folder `public/images/`
2. Di `wedding.json`, ubah URL foto menjadi `/images/nama-foto.jpg`
3. Update `next.config.js` jika menggunakan domain foto eksternal lain

---

## 🌐 Deploy ke Vercel

### Cara 1: Via GitHub (Disarankan)

```bash
# 1. Push ke GitHub
git init
git add .
git commit -m "Initial commit: Wedding invitation"
git remote add origin https://github.com/username/wedding-invitation.git
git push -u origin main

# 2. Buka https://vercel.com
# 3. Klik "Add New Project"
# 4. Import repository dari GitHub
# 5. Vercel otomatis detect Next.js — klik Deploy
# 6. Selesai! 🎉
```

### Cara 2: Via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy dari folder project
vercel

# Deploy ke production
vercel --prod
```

### Custom Domain di Vercel:
1. Buka dashboard Vercel → Project → Settings → Domains
2. Tambahkan domain Anda (misal: `raka-tasya.com`)
3. Update DNS sesuai instruksi Vercel

### URL dengan nama tamu (untuk undangan personal):
```
https://raka-tasya.vercel.app/?to=Budi+Santoso
https://raka-tasya.vercel.app/?to=Keluarga+Rahardjo
```

---

## 🎨 Kustomisasi Tema

Edit `tailwind.config.js` untuk mengubah warna tema:

```js
colors: {
  cream: '#FFF8F0',       // Warna latar utama
  gold: '#C9A84C',        // Aksen emas
  'gold-light': '#E4C97A',
  blush: '#F2D4CC',       // Aksen pink lembut
  charcoal: '#3D3530',    // Warna teks gelap
}
```

Edit `app/globals.css` untuk mengubah font atau animasi tambahan.

---

## 📦 Dependencies

| Package | Versi | Kegunaan |
|---|---|---|
| `next` | 14.2.5 | Framework utama |
| `react` | ^18 | UI library |
| `tailwindcss` | ^3.4 | Styling |
| `next/font` | built-in | Google Fonts (Playfair Display, Cormorant Garamond, Lato) |

> **Catatan:** Framer Motion bisa ditambahkan untuk animasi yang lebih canggih: `npm install framer-motion`

---

## 🔧 Build untuk Production

```bash
npm run build
npm run start
```

---

## 📄 Lisensi

Bebas digunakan untuk keperluan pribadi. Selamat menikah! 💍

---

*Made with ❤️ — Semoga pernikahan kalian penuh berkah dan kebahagiaan.*
