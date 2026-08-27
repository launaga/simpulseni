# Simpul Seni

Arsip & panggung digital kesenian Jakarta — implementasi PRD v0.2.

> **Konsep spekulatif. Tidak berafiliasi dengan Dewan Kesenian Jakarta.**
> DKJ adalah lembaga nyata; situs ini bukan produk atau proyek mereka.

## Jalankan

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # 157 halaman statis
```

## Stack

Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion ·
seed data lokal TypeScript · OG image otomatis via `next/og`.

## Dua mode

Aturan paling penting dari brief, dan ditegakkan di kode:

| Halaman | Mode | Perilaku |
|---|---|---|
| Beranda, Profil Seniman, Kategori, Koleksi | Kurasi | Reveal, parallax, showcase horizontal, layout asimetris |
| Detail Karya / Acara / Ruang | Kurasi ringan | Reveal saja, tanpa pinned scroll |
| Direktori, Hasil pencarian | Arsip | Nol animasi, padat, filter di URL |

## Palet brand

`#EB3B39` merah · `#0198A6` teal · `#FFBC00` kuning · `#FFFFFF` paper · `#001E21` ink

Dua turunan gelap — `merah-deep #B62825` dan `teal-deep #016A74` — dipakai
khusus untuk teks dan tautan agar lolos kontras WCAG AA di atas putih. Warna
brand aslinya tetap dipakai untuk elemen besar dan non-teks.

## Logo

Letakkan aset final di `public/brand/` (lihat `public/brand/README.md`).
`components/Logo.tsx` membacanya langsung dan jatuh ke wordmark tipografis
selama berkasnya belum ada.

## Kebijakan data & gambar

- Seluruh seniman, kolektif, peristiwa, dan ruang **nyata**, dari sumber publik.
- Field yang tidak ditemukan **dikosongkan, bukan ditebak** — karena itu banyak
  baris bertuliskan `belum tercatat`.
- `artistStatement` kosong untuk **seluruh** entri: mengarang pernyataan atas nama
  orang nyata melanggar guardrail. Halaman profil menampilkan empty state yang
  didesain, bukan kutipan karangan.
- Tidak ada gambar yang mengaku sebagai dokumentasi karya seniman nyata, dan tidak
  ada wajah hasil generate. Slot karya memakai `PlaceholderKarya` — gradien
  deterministik dari hash judul + nomor inventaris + label
  `DOKUMENTASI BELUM TERSEDIA`. Potret memakai monogram tipografis.
- Entri dengan konflik antar sumber (Museum MACAN, Galeria Sophilia, tahun berdiri
  Jakarta Biennale) **ditandai**, bukan diputuskan diam-diam.

## Dua keputusan yang menyimpang dari brief

1. **Showcase horizontal memakai scroll container native, bukan pinned
   scroll-jacking.** Syarat "tidak menjebak keyboard/screen reader" dan "fallback
   swipe di mobile" tidak bisa ditawar, dan container native memenuhinya secara
   bawaan. Progress bar dan tombol prev/next tetap ada.
2. **GSAP ScrollTrigger tidak dipakai.** Konsekuensi dari (1) — satu dependency
   lebih sedikit tanpa kehilangan perilaku.

## Struktur

```
app/          rute App Router — satu folder per halaman di arsitektur informasi
components/   Logo, PlaceholderKarya, Reveal, Parallax, ScrollHorizontal, kartu,
              kontrol filter, peta SVG Jakarta
lib/types.ts  model data §6 PRD
lib/data/     seed faktual — kategori, seniman, karya, acara, ruang, koleksi, artikel
lib/search.ts indeks pencarian + toleransi typo (jarak edit ≤ 2)
```

## Belum termasuk (sesuai pentahapan)

CMS & alur approval, halaman Resources (definisinya masih kabur — lihat §8.9 PRD),
peta interaktif, bahasa Inggris, API publik. Form kontribusi tidak punya backend:
pengiriman disimulasikan, tidak ada data yang meninggalkan browser.
