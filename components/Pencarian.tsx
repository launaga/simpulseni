'use client';

import Link from 'next/link';
import { useMemo } from 'react';
import { useFilterUrl } from './KontrolFilter';
import { cari, kelompokkan, labelTipe } from '@/lib/search';
import { kategori, koleksi } from '@/lib/data';

/** MODE ARSIP: nol animasi. Kecepatan mutlak (§8 tabel mode). */
export function Pencarian() {
  const { params, set } = useFilterUrl();
  const q = params.get('q') ?? '';

  const hasil = useMemo(() => (q.trim() ? cari(q) : []), [q]);
  const kelompok = useMemo(() => kelompokkan(hasil), [hasil]);

  return (
    <div className="shell py-12">
      <label htmlFor="q" className="meta text-ink">Cari di arsip</label>
      <input
        id="q" type="search" defaultValue={q} autoFocus
        onChange={(e) => set('q', e.target.value)}
        placeholder="Nama seniman, judul karya, acara, ruang…"
        className="mt-4 w-full border-b-2 border-ink bg-transparent pb-4 font-display text-h1 outline-none placeholder:text-line"
      />

      <p className="meta mt-6" role="status" aria-live="polite">
        {q.trim() ? `${hasil.length} hasil untuk "${q}"` : 'Mengindeks nama & alias seniman, anggota kolektif, judul karya, deskripsi, tag, nama acara, dan nama ruang'}
      </p>

      {q.trim() && hasil.length === 0 && (
        <div className="mt-12 max-w-prose">
          <h2 className="font-display text-h2">Tidak ada hasil — tapi ini bukan jalan buntu.</h2>
          <p className="mt-4 text-body text-slate">
            Coba ejaan lain, atau mulai dari kategori dan koleksi berikut.
          </p>
          <div className="mt-8">
            <h3 className="meta text-ink">Kategori</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {kategori.map((k) => (
                <li key={k.slug}>
                  <Link href={`/kategori/${k.slug}`} className="chip hover:border-ink">{k.nama}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-8">
            <h3 className="meta text-ink">Koleksi tematik</h3>
            <ul className="mt-3 space-y-2">
              {koleksi.map((c) => (
                <li key={c.slug}><Link href={`/koleksi/${c.slug}`} className="tautan">{c.judul}</Link></li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {kelompok.map(([tipe, isi]) => (
        <section key={tipe} className="mt-12" aria-labelledby={`grup-${tipe}`}>
          <h2 id={`grup-${tipe}`} className="meta text-ink">
            {labelTipe[tipe]} <span className="text-slate">({isi.length})</span>
          </h2>
          <ul className="mt-3 border-t border-line">
            {isi.map((h) => (
              <li key={h.href} className="border-b border-line">
                <Link href={h.href} className="flex flex-wrap items-baseline justify-between gap-3 py-3 hover:bg-surface">
                  <span className="text-body">{h.judul}</span>
                  {h.keterangan && <span className="font-mono text-sm text-slate">{h.keterangan}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
