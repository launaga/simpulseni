import type { Artikel } from '@/lib/types';

/**
 * Copy kuratorial dalam berkas ini adalah teks penempatan untuk konsep
 * spekulatif — disusun dari fakta di seed, bukan tulisan kurator. Sebelum
 * proyek nyata, ganti dengan tulisan kurator (Bagian F).
 */
export const artikel: Artikel[] = [
  {
    id: 'p1', judul: 'Desember Hitam, 1974', slug: 'desember-hitam-1974',
    penulis: 'Redaksi Simpul Seni', tanggal: '2025-01-14', waktuBaca: 7,
    ringkasan:
      'Protes seniman muda terhadap Pameran Besar Seni Lukis Indonesia, dan bagaimana ia membentuk arah biennale Jakarta selama lima dekade berikutnya.',
    isi: [
      'Pada 1974 Dewan Kesenian Jakarta menggelar Pameran Besar Seni Lukis Indonesia di Taman Ismail Marzuki. Delapan puluh tiga pelukis ikut serta; lima lukisan dipilih sebagai yang terbaik.',
      'Keputusan menjuri itulah yang memicu perlawanan. Sekelompok seniman muda menyatakan protes terhadap konsep estetika mapan yang dianggap dilembagakan lewat penjurian — peristiwa yang kemudian dikenal sebagai Desember Hitam.',
      'Jejak protes itu terbaca di edisi-edisi berikutnya. Pada Pameran Biennale V tahun 1982 — saat istilah "biennale" pertama kali dipakai — Komite Seni Rupa DKJ berhenti menjuri dan beralih ke sistem undangan berdasarkan umur, keberlanjutan praktik, dan inovasi.',
      'Setengah abad kemudian, Jakarta Biennale 2024 berjalan tanpa tema dan tanpa kurator pameran sama sekali. Garis dari 1974 ke 2024 bukan garis lurus, tetapi arahnya konsisten: menjauh dari satu otoritas yang memutuskan apa yang layak dipamerkan.',
    ],
    acaraTerkait: ['pameran-besar-seni-lukis-indonesia-1974', 'pameran-biennale-v-1982', 'jakarta-biennale-2024'],
  },
  {
    id: 'p2', judul: 'Biennale Tanpa Kurator', slug: 'biennale-tanpa-kurator',
    penulis: 'Redaksi Simpul Seni', tanggal: '2025-02-03', waktuBaca: 6,
    ringkasan:
      'Membaca keputusan Jakarta Biennale 2024 menghapus tema dan kurator pameran — dan apa artinya bagi cara sebuah arsip mencatat peristiwa.',
    isi: [
      'Jakarta Biennale 2024 berlangsung 1 Oktober hingga 15 November: lima puluh hari untuk lima puluh tahun. Penyelenggaranya bukan seorang direktur artistik, melainkan Majelis Jakarta — dua puluh kolektif seni.',
      'Konsep yang dipakai adalah "Lumbung": sumber daya dikumpulkan bersama lalu dibagi menurut kesepakatan. Konsekuensinya radikal untuk sebuah biennale: tidak ada tema tunggal, dan tidak ada kurator pameran.',
      'Bagi arsip, ini persoalan model data. Bidang "kurator" pada catatan peristiwa tiba-tiba kosong bukan karena informasinya belum ditemukan, melainkan karena memang tidak ada. Arsip yang jujur harus bisa membedakan dua jenis kekosongan itu.',
      'Simpul Seni memilih membiarkannya kosong dan menjelaskannya, alih-alih mengisinya dengan nama penyelenggara agar tabelnya terlihat rapi.',
    ],
    acaraTerkait: ['jakarta-biennale-2024'],
  },
  {
    id: 'p3', judul: 'Kenapa Kolektif Menang di Jakarta', slug: 'kenapa-kolektif-menang-di-jakarta',
    penulis: 'Redaksi Simpul Seni', tanggal: '2025-03-11', waktuBaca: 8,
    ringkasan:
      'Dari Gerakan Seni Rupa Baru sampai Majelis Jakarta — kenapa bentuk kolektif begitu dominan di ekosistem seni kota ini.',
    isi: [
      'FX Harsono termasuk pendiri Gerakan Seni Rupa Baru. Puluhan tahun kemudian, ruangrupa mengurasi Jakarta Biennale 2013, dan pada 2024 dua puluh kolektif menyelenggarakan biennale bersama-sama.',
      'Tromarama, dibentuk pada 2006 oleh tiga lulusan ITB, memperlihatkan hal yang sama di skala lebih kecil: karya ditandatangani nama kolektif, bukan nama orang.',
      'Bagi basis data, ini bukan detail. Model yang hanya mengenal seniman sebagai individu akan patah persis di kasus paling penting kota ini. Simpul Seni memakai bidang tipe — individu atau kolektif — dan daftar anggota, sehingga Tromarama bisa berdiri sebagai satu entitas sekaligus menyimpan tiga nama di dalamnya.',
    ],
    senimanTerkait: ['fx-harsono', 'tromarama'],
    acaraTerkait: ['jakarta-biennale-2013-siasat', 'jakarta-biennale-2024'],
  },
  {
    id: 'p4', judul: 'Dari Kanvas ke Kode', slug: 'dari-kanvas-ke-kode',
    penulis: 'Redaksi Simpul Seni', tanggal: '2025-04-08', waktuBaca: 6,
    ringkasan: 'Perpindahan generasi menuju praktik digital, dan tagihan arsip yang menyertainya.',
    isi: [
      'Karya pertama Tromarama, Serigala Militia (2006), dibuat dari 450 bingkai cukilan kayu lapis berukuran A4 — sebuah pekerjaan tangan yang menghasilkan video.',
      'Dalam dua dekade berikutnya praktik mereka bergerak ke lenticular print, instalasi, dan ruang virtual: Living Room dan Studio pada 2015, Private Riots yang tampil di Art Basel Hong Kong 2016, hingga Turn On #2.',
      'Karya berbasis perangkat lunak menua dengan cara yang berbeda dari kanvas. Yang perlu diarsipkan bukan hanya file, melainkan juga lingkungan yang membuatnya bisa berjalan. Ini pekerjaan yang belum banyak dianggarkan lembaga mana pun di Indonesia.',
    ],
    senimanTerkait: ['tromarama'],
    karyaTerkait: ['serigala-militia', 'private-riots', 'living-room', 'studio'],
  },
  {
    id: 'p5', judul: 'Siapa yang Memiliki Foto Karya Seni?', slug: 'siapa-yang-memiliki-foto-karya-seni',
    penulis: 'Redaksi Simpul Seni', tanggal: '2025-05-20', waktuBaca: 9,
    ringkasan:
      'Hak cipta reproduksi dalam praktik arsip — dan mengapa halaman-halaman di situs ini banyak yang bergambar kosong.',
    isi: [
      'UU 28/2014 mengatur hak moral tanpa batas waktu. Foto sebuah karya seni memiliki hak cipta yang terpisah dari karya yang difoto. Untuk seniman yang telah wafat, hak ekonominya berpindah ke ahli waris.',
      'Artinya sebuah arsip publik tidak bisa sekadar menautkan gambar yang beredar di internet. Setiap reproduksi memerlukan status lisensi yang bisa dipertanggungjawabkan.',
      'Simpul Seni menyimpan bidang status lisensi pada setiap catatan karya, dengan lima nilai: milik DKJ, izin seniman, izin ahli waris, domain publik, dan belum diverifikasi. Seluruh entri dalam seed ini berstatus belum diverifikasi.',
      'Karena itulah kartu bertuliskan "Dokumentasi belum tersedia" muncul di mana-mana. Itu bukan kegagalan desain, melainkan keadaan arsip yang sebenarnya — dan alasan situs semacam ini perlu ada.',
    ],
  },
  {
    id: 'p6', judul: 'Peta Ruang Seni Jakarta', slug: 'peta-ruang-seni-jakarta',
    penulis: 'Redaksi Simpul Seni', tanggal: '2025-06-17', waktuBaca: 7,
    ringkasan:
      'Pergeseran geografis pusat aktivitas seni kota, dan kekosongan yang nyata di wilayah timur.',
    isi: [
      'Hitung ruang seni yang tercatat di arsip ini per wilayah, dan hasilnya timpang: Jakarta Pusat dan Jakarta Selatan padat, Jakarta Timur nyaris kosong.',
      'Godaannya adalah menganggap itu kekurangan data. Sebagian memang begitu — arsip ini masih muda. Tetapi sebagian besar adalah temuan: infrastruktur galeri komersial dan ruang alternatif memang terkonsentrasi di poros Menteng–Kemang–Kebayoran.',
      'Peta wilayah di halaman Ruang Seni sengaja menampilkan ketimpangan itu apa adanya, tanpa dihaluskan. Sebuah nol pada Jakarta Timur adalah informasi.',
      'Catatan tambahan: dua entri dalam arsip ini punya wilayah yang diperselisihkan sumber — Museum MACAN (Barat vs Utara) dan Galeria Sophilia di Kemayoran (Pusat vs Utara). Keduanya ditandai, bukan diputuskan diam-diam.',
    ],
  },
];
