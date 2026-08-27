import type { Metadata } from 'next';
import Link from 'next/link';
import { angkaArsip } from '@/lib/queries';

export const metadata: Metadata = {
  title: 'Tentang',
  description: 'Simpul Seni adalah konsep spekulatif untuk arsip digital publik kesenian Jakarta. Tidak berafiliasi dengan Dewan Kesenian Jakarta.',
};

export default function HalamanTentang() {
  const a = angkaArsip();
  return (
    <>
      <header className="border-b border-line">
        <div className="shell py-20">
          <p className="meta">Tentang</p>
          <h1 className="mt-4 max-w-[18ch] font-display text-display">
            Arsip yang jujur soal apa yang belum dimilikinya
          </h1>
        </div>
      </header>

      <div className="shell grid gap-14 py-16 lg:grid-cols-[minmax(0,68ch)_1fr]">
        <div className="space-y-6">
          <p className="text-body">
            Simpul Seni adalah arsip digital publik yang mendokumentasikan ekosistem
            kesenian Jakarta — karya, seniman, peristiwa, ruang — sekaligus menjadi
            panggung showcase bagi seniman yang tidak punya website sendiri.
          </p>
          <p className="text-body">
            Fungsi kedua itu bukan tempelan. Justru itu yang membuat arsipnya tumbuh:
            seniman punya insentif nyata untuk menyerahkan materi, karena mereka
            mendapat halaman yang layak dikirim ke kurator.
          </p>

          <h2 className="pt-6 font-display text-h2">Kebijakan data</h2>
          <p className="text-body">
            Seluruh seniman, kolektif, peristiwa, dan ruang di sini nyata, dengan
            informasi terdokumentasi publik. Batasnya tegas: tidak ada bio karangan,
            tanggal karangan, atau kutipan karangan yang ditempelkan ke nama nyata.
            Bila sebuah detail tidak ditemukan di sumber, field-nya dikosongkan —
            bukan ditebak. Itu sebabnya banyak baris di situs ini bertuliskan
            <span className="font-mono text-sm"> belum tercatat</span>.
          </p>

          <h2 className="pt-6 font-display text-h2">Kebijakan gambar</h2>
          <p className="text-body">
            Tidak ada satu pun gambar di situs ini yang mengaku sebagai dokumentasi
            karya seniman nyata, dan tidak ada wajah hasil generate yang mengaku
            sebagai potret. Slot karya memakai placeholder prosedural — gradien
            deterministik dari judul karya — berlabel{' '}
            <span className="font-mono text-sm">dokumentasi belum tersedia</span>.
            Potret seniman memakai monogram tipografis.
          </p>
          <p className="text-body">
            Kekosongan itu bukan kelemahan, melainkan tesis produknya:{' '}
            <Link href="/artikel/siapa-yang-memiliki-foto-karya-seni" className="tautan">
              arsip Jakarta memang belum lengkap
            </Link>, dan itulah alasan situs ini ada.
          </p>

          <h2 className="pt-6 font-display text-h2">Catatan verifikasi</h2>
          <ul className="ml-5 list-disc space-y-2 text-body">
            <li>
              Tahun berdiri Jakarta Biennale: sumber Indonesia dan DKJ menyebut 1974;
              satu sumber berbahasa Inggris menyebut 1968. Dipakai <strong>1974</strong>.
            </li>
            <li>
              Wilayah administratif beberapa venue diperselisihkan — Museum MACAN
              (Barat vs Utara) dan Galeria Sophilia di Kemayoran (Pusat vs Utara).
              Keduanya ditandai di halaman masing-masing.
            </li>
            <li>
              Jam operasional dan harga tiket seluruh venue bersifat indikatif.
              Ini data yang paling cepat basi.
            </li>
          </ul>

          <div className="mt-10 rounded-card border-l-2 border-merah bg-merah/5 p-6">
            <p className="meta text-ink">Status proyek</p>
            <p className="mt-3 text-body">
              <strong>Konsep spekulatif.</strong> Tidak berafiliasi dengan Dewan Kesenian
              Jakarta. DKJ adalah lembaga nyata; situs ini bukan produk atau proyek mereka.
            </p>
          </div>
        </div>

        <aside>
          <h2 className="meta text-ink">Isi arsip</h2>
          <dl className="mt-4 border-t border-line">
            {[
              ['Seniman & kolektif', a.seniman],
              ['Karya tercatat', a.karya],
              ['Peristiwa', a.acara],
              ['Ruang seni', a.ruang],
            ].map(([l, n]) => (
              <div key={l as string} className="flex items-baseline justify-between border-b border-line py-3">
                <dt className="text-sm text-slate">{l}</dt>
                <dd className="font-display text-2xl">{n}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-sm leading-relaxed text-slate">
            Seluruh {a.karya} karya berstatus dokumentasi belum tersedia — lisensi
            reproduksinya belum diverifikasi.
          </p>
        </aside>
      </div>
    </>
  );
}
