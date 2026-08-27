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
        <h3 className="font-display text-xl leading-tight group-hover:underline group-hover:decoration-merah group-hover:underline-offset-4">
          {karya.judul}
        </h3>
        <p className="mt-1.5 text-sm text-slate">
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
        <div className="relative flex aspect-[4/5] items-center justify-center bg-ink">
          <span aria-hidden className="font-display text-[6rem] leading-none text-paper/90">
            {inisial}
          </span>
          <span className="absolute bottom-3 left-4 font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-paper/50">
            Potret belum tersedia
          </span>
          {seniman.tipe === 'kolektif' && (
            <span className="absolute right-3 top-3 rounded-card bg-kuning px-2 py-1 font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-ink">
              Kolektif
            </span>
          )}
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-display text-2xl leading-tight group-hover:underline group-hover:decoration-merah group-hover:underline-offset-4">
          {seniman.nama}
        </h3>
        <p className="meta mt-3">{seniman.disiplin.slice(0, 3).join(' · ')}</p>
        {seniman.bioSingkat && (
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate">{seniman.bioSingkat}</p>
        )}
      </div>
    </Link>
  );
}

export function KartuAcara({ acara }: { acara: Acara }) {
  return (
    <Link href={`/kalender/${acara.slug}`} className="kartu group p-5">
      <p className="meta">{rentangTanggal(acara.tanggalMulai, acara.tanggalSelesai, acara.tahun)}</p>
      <h3 className="mt-3 font-display text-xl leading-tight group-hover:underline group-hover:decoration-merah group-hover:underline-offset-4">
        {acara.nama}
      </h3>
      {acara.tema && <p className="mt-2 text-sm italic text-slate">{acara.tema}</p>}
      <p className="meta mt-4 text-teal-deep">{acara.jenis}</p>
    </Link>
  );
}

export function KartuArtikel({ artikel, besar = false }: { artikel: Artikel; besar?: boolean }) {
  return (
    <Link href={`/artikel/${artikel.slug}`} className="kartu group p-5 md:p-6">
      <p className="meta">{artikel.waktuBaca} menit baca</p>
      <h3
        className={`mt-3 font-display leading-tight group-hover:underline group-hover:decoration-merah group-hover:underline-offset-4 ${
          besar ? 'text-h2' : 'text-xl'
        }`}
      >
        {artikel.judul}
      </h3>
      <p className={`mt-3 text-slate ${besar ? 'text-body' : 'text-sm leading-relaxed'}`}>
        {artikel.ringkasan}
      </p>
    </Link>
  );
}

export function KartuRuang({ ruang }: { ruang: Ruang }) {
  return (
    <Link href={`/ruang/${ruang.wilayah}/${ruang.slug}`} className="kartu group p-5">
      <p className="meta">{labelWilayah[ruang.wilayah]}</p>
      <h3 className="mt-3 font-display text-xl leading-tight group-hover:underline group-hover:decoration-merah group-hover:underline-offset-4">
        {ruang.nama}
      </h3>
      <p className="mt-2 text-sm text-slate">{labelJenisRuang[ruang.jenisRuang]}</p>
      {ruang.statusVerifikasiData !== 'terverifikasi' && (
        <p className="meta mt-4 text-merah-deep">
          {ruang.statusVerifikasiData === 'konflik_sumber' ? 'Konflik sumber' : 'Data indikatif'}
        </p>
      )}
    </Link>
  );
}
