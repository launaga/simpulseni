export type StatusLisensi =
  | 'milik_dkj' | 'izin_seniman' | 'izin_ahli_waris' | 'domain_publik' | 'belum_diverifikasi';
export type StatusDokumentasi = 'tersedia' | 'belum_tersedia';
export type Wilayah = 'pusat' | 'utara' | 'barat' | 'selatan' | 'timur';

export interface Karya {
  id: string;
  judul: string;
  slug: string;
  tahun: number | null;
  tahunPerkiraan?: boolean;
  deskripsi?: string;
  medium?: string;
  dimensi?: string;
  kategori: string;          // slug kategori
  subkategori?: string;      // slug subkategori
  tag: string[];
  seniman: string[];         // slug seniman (many-to-many)
  gambarUtama?: string;
  galeriGambar?: string[];
  videoUrl?: string;
  lokasiKoleksi?: string;
  kreditFoto?: string;
  statusLisensi: StatusLisensi;
  statusDokumentasi: StatusDokumentasi;
  sumberArsip?: string;
}

export interface EntriCV { tahun?: string; judul: string; tempat?: string }

export interface Seniman {
  id: string;
  nama: string;
  namaAlias?: string[];
  slug: string;
  tahunLahir: number | null;
  tahunWafat?: number | null;
  tanggalLahir?: string;
  kotaLahir?: string;
  kotaBasis?: string;
  disiplin: string[];
  bioSingkat?: string;
  bioPanjang?: string;
  artistStatement?: string;
  cvPameran: EntriCV[];
  penghargaan: EntriCV[];
  representasiGaleri?: string;
  tipe: 'individu' | 'kolektif';
  anggota?: { nama: string; catatan?: string }[];
  tautanEksternal?: { label: string; url: string }[];
  acara?: string[];          // slug acara
  statusVerifikasi: 'terverifikasi' | 'perlu_verifikasi';
}

export interface Subkategori { nama: string; slug: string }
export interface Kategori {
  id: string; nama: string; slug: string; deskripsi: string;
  subkategori: Subkategori[]; urutan: number;
}

export interface Acara {
  id: string; nama: string; slug: string; edisi?: string;
  jenis: 'biennale' | 'pameran' | 'festival' | 'pertunjukan' | 'lokakarya' | 'diskusi';
  tanggalMulai: string | null;   // ISO; null bila hanya tahun yang tercatat
  tanggalSelesai: string | null;
  tahun: number;
  tema?: string;
  deskripsi?: string;
  penyelenggara?: string;
  ruang: string[];               // slug ruang (many-to-many)
  kurator?: string[];
  pengisiAcara?: string[];       // slug seniman
  vendor?: { nama: string; peran: string }[];
  kapasitasTiket?: number;
  hargaTiket?: string;
  tautanTiket?: string;
  status: 'mendatang' | 'berlangsung' | 'arsip';
  dokumentasi?: string[];
  catatanVerifikasi?: string;
}

export interface Ruang {
  id: string; nama: string; slug: string; wilayah: Wilayah;
  alamat?: string; kecamatan?: string;
  jenisRuang: 'museum' | 'galeri_komersial' | 'ruang_alternatif' | 'gedung_pertunjukan' | 'kompleks_kesenian' | 'studio';
  tahunBerdiri?: number | null;
  deskripsi?: string;
  kapasitas?: string;
  jamOperasional?: string;
  tiketMasuk?: string;
  situsWeb?: string;
  statusOperasional: 'aktif' | 'tidak_diketahui';
  statusVerifikasiData: 'terverifikasi' | 'indikatif' | 'konflik_sumber';
  catatanVerifikasi?: string;
}

export interface Artikel {
  id: string; judul: string; slug: string; penulis: string; tanggal: string;
  ringkasan: string; isi: string[];
  karyaTerkait?: string[]; senimanTerkait?: string[]; acaraTerkait?: string[];
  waktuBaca: number;
}

export interface Koleksi {
  id: string; judul: string; slug: string; kurator: string;
  pengantarKuratorial: string; karya: string[]; seniman: string[]; urutan: number;
}
