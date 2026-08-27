import type { Kategori } from '@/lib/types';

export const kategori: Kategori[] = [
  {
    id: 'k1', nama: 'Seni Rupa', slug: 'seni-rupa', urutan: 1,
    deskripsi:
      'Lukisan, patung, grafis, dan instalasi — lapis paling tebal dalam arsip Jakarta, sekaligus yang paling banyak berpindah tangan tanpa catatan.',
    subkategori: [
      { nama: 'Lukisan', slug: 'lukisan' },
      { nama: 'Patung', slug: 'patung' },
      { nama: 'Grafis', slug: 'grafis' },
      { nama: 'Instalasi', slug: 'instalasi' },
    ],
  },
  {
    id: 'k2', nama: 'Film & Media', slug: 'film-media', urutan: 2,
    deskripsi:
      'Film, fotografi, seni digital, dan multimedia. Kategori yang paling cepat berubah medium — dan paling rapuh secara arsip.',
    subkategori: [
      { nama: 'Film', slug: 'film' },
      { nama: 'Fotografi', slug: 'fotografi' },
      { nama: 'Seni Digital', slug: 'seni-digital' },
      { nama: 'Multimedia', slug: 'multimedia' },
    ],
  },
  {
    id: 'k3', nama: 'Seni Pertunjukan', slug: 'seni-pertunjukan', urutan: 3,
    deskripsi:
      'Teater, tari, musik. Karyanya selesai saat lampu padam; yang tersisa hanya dokumentasi — itulah sebabnya arsip peristiwa penting.',
    subkategori: [
      { nama: 'Teater', slug: 'teater' },
      { nama: 'Tari', slug: 'tari' },
      { nama: 'Musik', slug: 'musik' },
    ],
  },
  {
    id: 'k4', nama: 'Sastra', slug: 'sastra', urutan: 4,
    deskripsi: 'Novel, cerpen, puisi — dan pertemuannya dengan panggung serta seni rupa Jakarta.',
    subkategori: [
      { nama: 'Novel', slug: 'novel' },
      { nama: 'Cerpen', slug: 'cerpen' },
      { nama: 'Puisi', slug: 'puisi' },
    ],
  },
  {
    id: 'k5', nama: 'Arsitektur & Desain', slug: 'arsitektur-desain', urutan: 5,
    deskripsi: 'Ruang yang dibangun kota, dan bahasa visual yang menyertainya.',
    subkategori: [
      { nama: 'Arsitektur', slug: 'arsitektur' },
      { nama: 'Desain Grafis', slug: 'desain-grafis' },
    ],
  },
];
