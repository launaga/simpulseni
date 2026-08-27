import type { Karya } from '@/lib/types';

/**
 * Hanya karya yang tercatat di sumber publik. Tidak ada satu pun gambar
 * dokumentasi — seluruh entri berstatus `belum_tersedia` dan dirender lewat
 * PlaceholderKarya. Ini keadaan arsip yang sebenarnya, bukan kekurangan seed.
 */
export const karya: Karya[] = [
  {
    id: 'w1', judul: 'The Mountain Dragon', slug: 'the-mountain-dragon',
    tahun: null, seniman: ['heri-dono'],
    kategori: 'seni-rupa', subkategori: 'lukisan', tag: ['lukisan'],
    medium: 'Akrilik di kanvas', dimensi: '160 × 260 cm',
    statusLisensi: 'belum_diverifikasi', statusDokumentasi: 'belum_tersedia',
  },
  {
    id: 'w2', judul: 'Double Helix Hammerhead', slug: 'double-helix-hammerhead',
    tahun: 2022, seniman: ['heri-dono'],
    kategori: 'seni-rupa', subkategori: 'instalasi', tag: ['instalasi'],
    statusLisensi: 'belum_diverifikasi', statusDokumentasi: 'belum_tersedia',
  },
  {
    id: 'w3', judul: 'Writing in the Rain', slug: 'writing-in-the-rain',
    tahun: 2012, seniman: ['fx-harsono'],
    kategori: 'film-media', subkategori: 'multimedia', tag: ['video', 'performans'],
    statusLisensi: 'belum_diverifikasi', statusDokumentasi: 'belum_tersedia',
  },
  {
    id: 'w4', judul: 'Displaced', slug: 'displaced',
    tahun: 2003, seniman: ['fx-harsono'],
    kategori: 'seni-rupa', subkategori: 'instalasi', tag: ['instalasi'],
    statusLisensi: 'belum_diverifikasi', statusDokumentasi: 'belum_tersedia',
  },
  {
    id: 'w5', judul: "Java's Machine: Family Chronicle", slug: 'javas-machine-family-chronicle',
    tahun: null, seniman: ['jompet-kuswidananto'],
    kategori: 'seni-rupa', subkategori: 'instalasi', tag: ['instalasi'],
    deskripsi:
      'Figur tentara tanpa kepala dan instrumen marching band sebagai gambaran sejarah yang terputus.',
    statusLisensi: 'belum_diverifikasi', statusDokumentasi: 'belum_tersedia',
  },
  {
    id: 'w6', judul: 'Serigala Militia', slug: 'serigala-militia',
    tahun: 2006, seniman: ['tromarama'],
    kategori: 'film-media', subkategori: 'seni-digital', tag: ['video', 'stop-motion'],
    medium: 'Video stop-motion',
    deskripsi:
      'Karya pertama Tromarama, dibuat untuk band Seringai dari 450 bingkai cukilan kayu lapis berukuran A4.',
    statusLisensi: 'belum_diverifikasi', statusDokumentasi: 'belum_tersedia',
  },
  {
    id: 'w7', judul: 'Private Riots', slug: 'private-riots',
    tahun: 2014, seniman: ['tromarama'],
    kategori: 'film-media', subkategori: 'multimedia', tag: ['instalasi', 'video'],
    deskripsi:
      '2014–2016. Terpilih di Encounters, Art Basel Hong Kong 2016, dikurasi Alexie Glass-Kantor.',
    statusLisensi: 'belum_diverifikasi', statusDokumentasi: 'belum_tersedia',
  },
  {
    id: 'w8', judul: 'Living Room', slug: 'living-room',
    tahun: 2015, seniman: ['tromarama'],
    kategori: 'film-media', subkategori: 'seni-digital', tag: ['lenticular'],
    medium: 'Lenticular print',
    statusLisensi: 'belum_diverifikasi', statusDokumentasi: 'belum_tersedia',
  },
  {
    id: 'w9', judul: 'Studio', slug: 'studio',
    tahun: 2015, seniman: ['tromarama'],
    kategori: 'film-media', subkategori: 'seni-digital', tag: ['lenticular'],
    medium: 'Lenticular print',
    statusLisensi: 'belum_diverifikasi', statusDokumentasi: 'belum_tersedia',
  },
  {
    id: 'w10', judul: 'Marjin', slug: 'marjin',
    tahun: null, seniman: ['tromarama'],
    kategori: 'film-media', subkategori: 'multimedia', tag: ['instalasi'],
    lokasiKoleksi: 'Ditampilkan di Ruang Garda — Distrik Seni × Sarinah',
    statusLisensi: 'belum_diverifikasi', statusDokumentasi: 'belum_tersedia',
  },
  {
    id: 'w11', judul: 'Turn On #2', slug: 'turn-on-2',
    tahun: 2026, seniman: ['tromarama'],
    kategori: 'film-media', subkategori: 'seni-digital', tag: ['instalasi'],
    statusLisensi: 'belum_diverifikasi', statusDokumentasi: 'belum_tersedia',
  },
  {
    id: 'w12', judul: 'The Man from Bantul', slug: 'the-man-from-bantul',
    tahun: 2000, seniman: ['i-nyoman-masriadi'],
    kategori: 'seni-rupa', subkategori: 'lukisan', tag: ['lukisan'],
    statusLisensi: 'belum_diverifikasi', statusDokumentasi: 'belum_tersedia',
  },
  {
    id: 'w13', judul: 'Jagoan Neon', slug: 'jagoan-neon',
    tahun: 2007, seniman: ['i-nyoman-masriadi'],
    kategori: 'seni-rupa', subkategori: 'lukisan', tag: ['lukisan'],
    statusLisensi: 'belum_diverifikasi', statusDokumentasi: 'belum_tersedia',
  },
  {
    id: 'w14', judul: 'Garuda Wisnu Kencana', slug: 'garuda-wisnu-kencana',
    tahun: null, seniman: ['nyoman-nuarta'],
    kategori: 'seni-rupa', subkategori: 'patung', tag: ['patung'],
    lokasiKoleksi: 'Bali',
    statusLisensi: 'belum_diverifikasi', statusDokumentasi: 'belum_tersedia',
  },
  {
    id: 'w15', judul: 'Patung Kuda Jenderal Sudirman', slug: 'patung-kuda-jenderal-sudirman',
    tahun: null, seniman: ['nyoman-nuarta'],
    kategori: 'seni-rupa', subkategori: 'patung', tag: ['patung'],
    lokasiKoleksi: 'Jakarta',
    statusLisensi: 'belum_diverifikasi', statusDokumentasi: 'belum_tersedia',
  },
  {
    id: 'w16', judul: 'Green Hypermarket', slug: 'green-hypermarket',
    tahun: null, seniman: ['edwin-roseno'],
    kategori: 'film-media', subkategori: 'fotografi', tag: ['fotografi'],
    deskripsi: 'Proyek fotografi konseptual.',
    statusLisensi: 'belum_diverifikasi', statusDokumentasi: 'belum_tersedia',
  },
  {
    id: 'w17', judul: 'Dokumentasi Proklamasi 17 Agustus 1945', slug: 'dokumentasi-proklamasi-1945',
    tahun: 1945, seniman: ['frans-mendur', 'alex-mendur'],
    kategori: 'film-media', subkategori: 'fotografi', tag: ['fotografi', 'sejarah'],
    deskripsi:
      'Dokumentasi peristiwa Proklamasi Kemerdekaan. Hanya bidikan Frans Mendur yang terpublikasi luas.',
    statusLisensi: 'belum_diverifikasi', statusDokumentasi: 'belum_tersedia',
  },
];
