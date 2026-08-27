import type { Seniman } from '@/lib/types';

/**
 * Seed faktual. Aturan §4.1 PRD: field yang tidak ditemukan di sumber publik
 * DIKOSONGKAN, bukan ditebak.
 *
 * `artistStatement` sengaja kosong untuk seluruh entri: mengarang pernyataan
 * seniman atas nama orang nyata melanggar guardrail Bagian F. Halaman profil
 * menampilkan empty state yang didesain, bukan kutipan karangan.
 */
export const seniman: Seniman[] = [
  {
    id: 's1', nama: 'Heri Dono', slug: 'heri-dono', tipe: 'individu',
    tahunLahir: 1960, tanggalLahir: '12 Juni 1960',
    kotaLahir: 'Jakarta', kotaBasis: 'Yogyakarta',
    disiplin: ['Seni Rupa', 'Lukisan', 'Instalasi'],
    bioSingkat:
      'Menempuh pendidikan seni di Yogyakarta. Dikenal memadukan wayang kulit dan seni rakyat tradisional dengan budaya pop global serta isu sosial-politik: humor satire yang tajam di permukaan, kritik kekuasaan di baliknya.',
    bioPanjang:
      'Karyanya tercatat dalam koleksi Tropenmuseum Amsterdam dan Deutsche Australia, Canberra. Mewakili Indonesia di Venice Biennale ke-56 pada 2015.',
    artistStatement: undefined,
    cvPameran: [{ tahun: '2015', judul: 'Venice Biennale ke-56', tempat: 'Venesia, mewakili Indonesia' }],
    penghargaan: [],
    representasiGaleri: undefined,
    statusVerifikasi: 'terverifikasi',
  },
  {
    id: 's2', nama: 'FX Harsono', slug: 'fx-harsono', tipe: 'individu',
    namaAlias: ['Oh Hong Boen'],
    tahunLahir: 1949, tanggalLahir: '22 Maret 1949',
    kotaLahir: 'Blitar', kotaBasis: undefined,
    disiplin: ['Seni Rupa', 'Instalasi', 'Grafis', 'Performans'],
    bioSingkat:
      'Salah satu pendiri Gerakan Seni Rupa Baru dan pelopor seni kontemporer Indonesia. Karyanya berpusat pada identitas, sejarah, dan memori, termasuk kritik sosial-politik yang disuarakan bahkan pada masa Orde Baru.',
    cvPameran: [], penghargaan: [], statusVerifikasi: 'terverifikasi',
  },
  {
    id: 's3', nama: 'Christine Ay Tjoe', slug: 'christine-ay-tjoe', tipe: 'individu',
    tahunLahir: null, disiplin: ['Seni Rupa', 'Lukisan', 'Grafis'],
    bioSingkat:
      'Bekerja lintas medium; dikenal lewat karya abstrak yang padat emosi, mengeksplorasi tema kehidupan, kematian, dan spiritualitas.',
    cvPameran: [], penghargaan: [], statusVerifikasi: 'perlu_verifikasi',
  },
  {
    id: 's4', nama: 'Jompet Kuswidananto', slug: 'jompet-kuswidananto', tipe: 'individu',
    tahunLahir: null, kotaBasis: 'Yogyakarta',
    disiplin: ['Multimedia', 'Instalasi', 'Performans', 'Video'],
    bioSingkat:
      'Karyanya merefleksikan sejarah kolonial, kekuasaan, identitas Jawa, dan transformasi budaya Indonesia pasca-Reformasi.',
    cvPameran: [
      { judul: 'Yokohama Triennale', tempat: 'Yokohama' },
      { judul: 'Asian Art Biennale', tempat: 'Dhaka' },
      { judul: 'ZKM Karlsruhe', tempat: 'Karlsruhe, Jerman' },
      { tahun: '2024', judul: 'The Inherited Echoes (tunggal)' },
    ],
    penghargaan: [], statusVerifikasi: 'terverifikasi',
  },
  {
    id: 's5', nama: 'Titarubi', slug: 'titarubi', tipe: 'individu',
    tahunLahir: null, disiplin: ['Seni Rupa', 'Instalasi'],
    bioSingkat:
      'Dikenal lewat instalasi berskala berani yang mengeksplorasi tema kekuasaan, gender, dan sejarah.',
    cvPameran: [], penghargaan: [], statusVerifikasi: 'perlu_verifikasi',
  },
  {
    id: 's6', nama: 'Tromarama', slug: 'tromarama', tipe: 'kolektif',
    tahunLahir: 2006, kotaBasis: 'Bandung dan Jakarta',
    disiplin: ['Seni Digital', 'Multimedia'],
    anggota: [
      { nama: 'Febie Babyrose', catatan: 'l. 1985, Jakarta — lulusan ITB' },
      { nama: 'Herbert Hans', catatan: 'l. 1984, Jakarta — lulusan ITB' },
      { nama: 'Ruddy Hatumena', catatan: 'l. 1984, Bahrain — lulusan ITB' },
    ],
    bioSingkat:
      'Kolektif yang dibentuk pada 2006, bekerja lewat stop-motion, video art, instalasi, dan lenticular print. Terbentuk saat lokakarya video musik; nama kolektifnya berasal dari pengalaman "trauma" pembuatan karya pertamanya.',
    bioPanjang:
      'Karya pertama, Serigala Militia (2006) untuk band Seringai, dibuat dari 450 bingkai cukilan kayu lapis berukuran A4. Praktiknya menelusuri hiperrealitas era digital dan hubungan timbal balik antara ruang virtual dan fisik.',
    cvPameran: [
      { tahun: '2016', judul: 'Encounters, Art Basel Hong Kong', tempat: 'dikurasi Alexie Glass-Kantor' },
      { tahun: '2019', judul: 'Instrumenta: Machine/Magic', tempat: 'Galeri Nasional Indonesia' },
      { tahun: '2020', judul: 'NGV Triennial', tempat: 'Melbourne' },
      { tahun: '2021', judul: 'Universal Iteration; Mediascape', tempat: 'Salihara Arts Center' },
      { tahun: '2022', judul: 'Personalia; Last Words', tempat: 'ROH Project, Jakarta' },
      { judul: 'Pameran tunggal Eropa pertama', tempat: 'Stedelijk Museum' },
      { judul: 'Upon a Machine', tempat: 'The Kitchen, New York' },
    ],
    penghargaan: [],
    representasiGaleri: 'Kiang Malingue, Hong Kong',
    statusVerifikasi: 'terverifikasi',
  },

  // — Direktori tambahan (D.3) —
  { id: 's7', nama: 'Affandi', slug: 'affandi', tipe: 'individu', tahunLahir: null,
    disiplin: ['Lukisan'], bioSingkat: 'Maestro ekspresionisme Indonesia.',
    cvPameran: [], penghargaan: [], statusVerifikasi: 'perlu_verifikasi' },
  { id: 's8', nama: 'Raden Saleh', slug: 'raden-saleh', tipe: 'individu', tahunLahir: null,
    disiplin: ['Lukisan'], bioSingkat: 'Pelopor seni lukis modern Indonesia.',
    cvPameran: [], penghargaan: [], statusVerifikasi: 'perlu_verifikasi' },
  { id: 's9', nama: 'Basuki Abdullah', slug: 'basuki-abdullah', tipe: 'individu',
    tahunLahir: 1915, tanggalLahir: '27 Januari 1915', kotaLahir: 'Surakarta',
    disiplin: ['Lukisan'], bioSingkat: 'Koleksinya menjadi dasar Museum Basoeki Abdullah, Cilandak.',
    cvPameran: [], penghargaan: [], statusVerifikasi: 'terverifikasi' },
  { id: 's10', nama: 'I Nyoman Masriadi', slug: 'i-nyoman-masriadi', tipe: 'individu',
    tahunLahir: 1973, tanggalLahir: '28 Oktober 1973', kotaLahir: 'Gianyar',
    disiplin: ['Lukisan'],
    bioSingkat: 'Tercatat memegang rekor karya kontemporer Asia Tenggara termahal.',
    cvPameran: [], penghargaan: [], statusVerifikasi: 'terverifikasi' },
  { id: 's11', nama: 'Nyoman Nuarta', slug: 'nyoman-nuarta', tipe: 'individu', tahunLahir: null,
    disiplin: ['Patung'],
    bioSingkat: 'Pematung Garuda Wisnu Kencana dan Patung Kuda Jenderal Sudirman, Jakarta.',
    cvPameran: [], penghargaan: [], statusVerifikasi: 'terverifikasi' },
  { id: 's12', nama: 'Eko Nugroho', slug: 'eko-nugroho', tipe: 'individu', tahunLahir: null,
    kotaBasis: 'Yogyakarta', disiplin: ['Instalasi', 'Mural', 'Lukisan'],
    bioSingkat: 'Memadukan komik, street art, dan elemen tradisional.',
    cvPameran: [], penghargaan: [], statusVerifikasi: 'perlu_verifikasi' },
  { id: 's13', nama: 'Entang Wiharso', slug: 'entang-wiharso', tipe: 'individu', tahunLahir: null,
    disiplin: ['Instalasi', 'Lukisan'], cvPameran: [], penghargaan: [], statusVerifikasi: 'perlu_verifikasi' },
  { id: 's14', nama: 'Handiwirman Saputra', slug: 'handiwirman-saputra', tipe: 'individu', tahunLahir: null,
    disiplin: ['Instalasi', 'Lukisan'],
    bioSingkat: 'Mengolah objek sehari-hari dengan sentuhan surealisme.',
    cvPameran: [], penghargaan: [], statusVerifikasi: 'perlu_verifikasi' },
  { id: 's15', nama: 'Hana Madness', slug: 'hana-madness', tipe: 'individu', tahunLahir: null,
    disiplin: ['Seni Rupa', 'Ilustrasi'], bioSingkat: 'Bagian dari generasi seniman muda Indonesia.',
    cvPameran: [], penghargaan: [], statusVerifikasi: 'perlu_verifikasi' },
  { id: 's16', nama: 'Roby Dwi Antono', slug: 'roby-dwi-antono', tipe: 'individu', tahunLahir: null,
    disiplin: ['Lukisan'], bioSingkat: 'Surealisme kontemporer bernuansa budaya pop.',
    cvPameran: [], penghargaan: [], statusVerifikasi: 'perlu_verifikasi' },
  { id: 's17', nama: 'Jeihan Sukmantoro', slug: 'jeihan-sukmantoro', tipe: 'individu', tahunLahir: null,
    disiplin: ['Lukisan'], bioSingkat: 'Dijuluki "si mata hitam".',
    cvPameran: [], penghargaan: [], statusVerifikasi: 'perlu_verifikasi' },

  // — Fotografi (D.4) —
  { id: 's18', nama: 'Frans Mendur', slug: 'frans-mendur', tipe: 'individu', tahunLahir: null,
    disiplin: ['Fotografi'],
    bioSingkat: 'Pewarta foto; mendokumentasikan Proklamasi 17 Agustus 1945. Hanya bidikannya yang terpublikasi luas.',
    cvPameran: [], penghargaan: [], statusVerifikasi: 'terverifikasi' },
  { id: 's19', nama: 'Alex Mendur', slug: 'alex-mendur', tipe: 'individu', tahunLahir: null,
    disiplin: ['Fotografi'],
    bioSingkat: 'Pewarta foto; bersama saudaranya Frans Mendur mendokumentasikan Proklamasi 17 Agustus 1945.',
    cvPameran: [], penghargaan: [], statusVerifikasi: 'terverifikasi' },
  { id: 's20', nama: 'Oscar Motuloh', slug: 'oscar-motuloh', tipe: 'individu', tahunLahir: null,
    disiplin: ['Fotografi'],
    bioSingkat: 'Pendiri Galeri Foto Jurnalistik Antara; bekerja pada isu sosial dan kemanusiaan.',
    cvPameran: [], penghargaan: [], statusVerifikasi: 'terverifikasi' },
  { id: 's21', nama: 'Arbain Rambey', slug: 'arbain-rambey', tipe: 'individu', tahunLahir: null,
    disiplin: ['Fotografi'],
    bioSingkat: 'Fotografer senior Harian Kompas; dokumentasi sosial, politik, dan bencana.',
    cvPameran: [], penghargaan: [], statusVerifikasi: 'terverifikasi' },
  { id: 's22', nama: 'Darwis Triadi', slug: 'darwis-triadi', tipe: 'individu', tahunLahir: null,
    disiplin: ['Fotografi'],
    bioSingkat: 'Figur penting dalam pendidikan fotografi profesional Indonesia.',
    cvPameran: [], penghargaan: [], statusVerifikasi: 'perlu_verifikasi' },
  { id: 's23', nama: 'Joshua Irwandi', slug: 'joshua-irwandi', tipe: 'individu', tahunLahir: null,
    disiplin: ['Fotografi'],
    bioSingkat: 'Memperoleh pengakuan internasional lewat dokumentasi pandemi COVID-19 di Indonesia.',
    cvPameran: [], penghargaan: [], statusVerifikasi: 'terverifikasi' },
  { id: 's24', nama: 'Davy Linggar', slug: 'davy-linggar', tipe: 'individu', tahunLahir: null,
    disiplin: ['Fotografi'], bioSingkat: 'Menggabungkan seni dan dokumentasi.',
    cvPameran: [], penghargaan: [], statusVerifikasi: 'perlu_verifikasi' },
  { id: 's25', nama: 'Rony Zakaria', slug: 'rony-zakaria', tipe: 'individu', tahunLahir: null,
    disiplin: ['Fotografi'], bioSingkat: 'Fotografer dokumenter.',
    cvPameran: [], penghargaan: [], statusVerifikasi: 'perlu_verifikasi' },
  { id: 's26', nama: 'Edwin Roseno', slug: 'edwin-roseno', tipe: 'individu', tahunLahir: null,
    disiplin: ['Fotografi'], bioSingkat: 'Fotografi konseptual; proyek Green Hypermarket.',
    cvPameran: [], penghargaan: [], statusVerifikasi: 'perlu_verifikasi' },
  { id: 's27', nama: 'Wilis Yudha Baskoro', slug: 'wilis-yudha-baskoro', tipe: 'individu', tahunLahir: null,
    disiplin: ['Fotografi'], bioSingkat: 'Memperoleh pengakuan lewat World Press Photo.',
    cvPameran: [], penghargaan: [], statusVerifikasi: 'terverifikasi' },
];

export const senimanSorotan = ['heri-dono', 'tromarama', 'fx-harsono', 'jompet-kuswidananto'];
