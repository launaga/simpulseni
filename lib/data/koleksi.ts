import type { Koleksi } from '@/lib/types';

export const koleksi: Koleksi[] = [
  {
    id: 'c1', judul: 'Lumbung dan Setelahnya', slug: 'lumbung-dan-setelahnya', urutan: 1,
    kurator: 'Redaksi Simpul Seni',
    pengantarKuratorial:
      'Karya dan peristiwa seputar praktik kolektif Jakarta — dari ruangrupa yang mengurasi Jakarta Biennale 2013 hingga Majelis Jakarta yang menyelenggarakan edisi 2024 tanpa tema dan tanpa kurator pameran. Yang dikumpulkan di sini bukan gaya bersama, melainkan cara kerja bersama.',
    karya: ['serigala-militia', 'marjin'],
    seniman: ['tromarama', 'fx-harsono'],
  },
  {
    id: 'c2', judul: 'Sejarah yang Terputus', slug: 'sejarah-yang-terputus', urutan: 2,
    kurator: 'Redaksi Simpul Seni',
    pengantarKuratorial:
      'Karya yang membaca ulang kolonialisme, Orde Baru, dan memori. Figur tentara tanpa kepala pada Java’s Machine milik Jompet Kuswidananto dan kerja panjang FX Harsono atas identitas serta arsip keluarga bertemu di satu titik: sejarah yang sampai kepada kita dalam keadaan tidak utuh.',
    karya: ['javas-machine-family-chronicle', 'writing-in-the-rain', 'displaced'],
    seniman: ['jompet-kuswidananto', 'fx-harsono'],
  },
  {
    id: 'c3', judul: 'Layar, Kode, Kanvas', slug: 'layar-kode-kanvas', urutan: 3,
    kurator: 'Redaksi Simpul Seni',
    pengantarKuratorial:
      'Perpindahan medium dari lukisan ke praktik digital. Tromarama memulai dari 450 bingkai cukilan kayu lapis dan berakhir di ruang virtual — sebuah lintasan yang menjelaskan mengapa arsip seni kini harus mengarsipkan perangkat lunak, bukan hanya objek.',
    karya: ['serigala-militia', 'private-riots', 'living-room', 'studio', 'turn-on-2'],
    seniman: ['tromarama'],
  },
];
