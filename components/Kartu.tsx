import Link from 'next/link';
import { PlaceholderKarya } from './PlaceholderKarya';
import { senimanDari } from '@/lib/queries';
import { tahunTampil } from '@/lib/utils';
import type { Acara, Artikel, Karya, Ruang, Seniman } from '@/lib/types';
import { rentangTanggal } from '@/lib/utils';
import { labelJenisRuang, labelWilayah } from '@/lib/data';

export function KartuKarya({ karya, ukuran = 'md' }: { karya: Karya; ukuran?: 'sm' | 'md' | 'lg' }) {
  const penulis = senimanDari(karya.seniman);
  return (
    <Link href={`/karya/${karya.slug}`} className="kartu group">
      <div className="kartu-gambar">
        <PlaceholderKarya judul={karya.judul} ukuran={ukuran} />
      </div>
      <div className="p-4">
        <h3 className="font-display text-xl leading-tight transition-colors group-hover:text-merah-terang">
          {karya.judul}
        </h3>
        <p className="mt-1.5 text-sm text-fg2">
          {penulis.map((p) => p.nama).join(', ') || 'Seniman belum tercatat'}
        </p>
        <p className="meta mt-3">{tahunTampil(karya.tahun, karya.tahunPerkiraan)}</p>
      </div>
    </Link>
  );
}

/** Profil seniman diperlakukan seperti sampul majalah, bukan thumbnail (§8.1). */
export function KartuSeniman({ seniman }: { seniman: Seniman }) {
  const inisial = seniman.nama
    .split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase();

  return (
    <Link href={`/seniman/${seniman.slug}`} className="kartu group overflow-hidden">
      {/* Potret: monogram tipografis. Bukan wajah generate (§4.2). */}
      <div className="kartu-gambar">
        <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden bg-ink">
          {/* Dua benang yang berpotongan tepat di belakang monogram — simpul. */}
          <span aria-hidden className="absolute left-0 top-1/2 h-px w-full bg-line" />
          <span aria-hidden className="absolute left-1/2 top-0 h-full w-px bg-line" />
          <span
            aria-hidden
            className="relative font-display text-[5.5rem] font-semibold leading-none tracking-[-0.05em] text-fg"
          >
            {inisial}
          </span>
          <span className="absolute bottom-3 left-4 font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-fg2">
            Potret belum tersedia
          </span>
          {seniman.tipe === 'kolektif' && (
            <span className="absolute right-3 top-3 rounded-kontrol bg-kuning px-2 py-1 font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-ink">
              Kolektif
            </span>
          )}
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-display text-2xl leading-tight transition-colors group-hover:text-merah-terang">
          {seniman.nama}
        </h3>
        <p className="meta mt-3">{seniman.disiplin.slice(0, 3).join(' · ')}</p>
        {seniman.bioSingkat && (
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-fg2">{seniman.bioSingkat}</p>
        )}
      </div>
    </Link>
  );
}

export function KartuAcara({ acara }: { acara: Acara }) {
  return (
    <Link href={`/kalender/${acara.slug}`} className="kartu group p-5">
      <p className="meta">{rentangTanggal(acara.tanggalMulai, acara.tanggalSelesai, acara.tahun)}</p>
      <h3 className="mt-3 font-display text-xl leading-tight transition-colors group-hover:text-merah-terang">
        {acara.nama}
      </h3>
      {acara.tema && <p className="mt-2 text-sm italic text-fg2">{acara.tema}</p>}
      <p className="meta mt-4 text-teal-terang">{acara.jenis}</p>
    </Link>
  );
}

export function KartuArtikel({ artikel, besar = false }: { artikel: Artikel; besar?: boolean }) {
  return (
    <Link href={`/artikel/${artikel.slug}`} className="kartu group p-5 md:p-6">
      <p className="meta">{artikel.waktuBaca} menit baca</p>
      <h3
        className={`mt-3 font-display leading-tight transition-colors group-hover:text-merah-terang ${
          besar ? 'text-h2' : 'text-xl'
        }`}
      >
        {artikel.judul}
      </h3>
      <p className={`mt-3 text-fg2 ${besar ? 'text-body' : 'text-sm leading-relaxed'}`}>
        {artikel.ringkasan}
      </p>
    </Link>
  );
}

export function KartuRuang({ ruang }: { ruang: Ruang }) {
  return (
    <Link href={`/ruang/${ruang.wilayah}/${ruang.slug}`} className="kartu group p-5">
      <p className="meta">{labelWilayah[ruang.wilayah]}</p>
      <h3 className="mt-3 font-display text-xl leading-tight transition-colors group-hover:text-merah-terang">
        {ruang.nama}
      </h3>
      <p className="mt-2 text-sm text-fg2">{labelJenisRuang[ruang.jenisRuang]}</p>
      {ruang.statusVerifikasiData !== 'terverifikasi' && (
        <p className="meta mt-4 text-merah-terang">
          {ruang.statusVerifikasiData === 'konflik_sumber' ? 'Konflik sumber' : 'Data indikatif'}
        </p>
      )}
    </Link>
  );
}
