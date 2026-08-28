'use client';

import Link from 'next/link';
import { useMemo } from 'react';
import { useFilterUrl } from './KontrolFilter';
import type { Acara } from '@/lib/types';
import { cx, rentangTanggal } from '@/lib/utils';

const TAB = [
  { nilai: 'mendatang', label: 'Mendatang' },
  { nilai: 'berlangsung', label: 'Berlangsung' },
  { nilai: 'arsip', label: 'Arsip' },
] as const;

export function Kalender({ acara }: { acara: Acara[] }) {
  const { params, set, toggle } = useFilterUrl();
  const tab = (params.get('tab') ?? 'arsip') as Acara['status'];
  const jenis = params.getAll('jenis');
  const dekade = params.get('dekade');

  const opsiJenis = useMemo(
    () => Array.from(new Set(acara.map((a) => a.jenis))).sort(), [acara],
  );
  const opsiDekade = useMemo(
    () => Array.from(new Set(acara.map((a) => Math.floor(a.tahun / 10) * 10))).sort((a, b) => b - a),
    [acara],
  );

  const hasil = useMemo(() => {
    return acara
      .filter((a) => a.status === tab)
      .filter((a) => (jenis.length ? jenis.includes(a.jenis) : true))
      .filter((a) => (dekade ? Math.floor(a.tahun / 10) * 10 === Number(dekade) : true))
      .sort((a, b) => b.tahun - a.tahun || (b.tanggalMulai ?? '').localeCompare(a.tanggalMulai ?? ''));
  }, [acara, tab, jenis, dekade]);

  // Penanda dekade sticky menggantikan penanda bulan: seluruh seed berskala tahunan.
  const kelompok = useMemo(() => {
    const map = new Map<number, Acara[]>();
    hasil.forEach((a) => {
      const d = Math.floor(a.tahun / 10) * 10;
      map.set(d, [...(map.get(d) ?? []), a]);
    });
    return [...map.entries()];
  }, [hasil]);

  return (
    <div className="shell py-12">
      <div role="tablist" aria-label="Status acara" className="flex flex-wrap gap-2 border-b border-line pb-4">
        {TAB.map((t) => {
          const jumlah = acara.filter((a) => a.status === t.nilai).length;
          const aktif = tab === t.nilai;
          return (
            <button
              key={t.nilai} type="button" role="tab" aria-selected={aktif}
              onClick={() => set('tab', t.nilai)}
              className={cx(
                'rounded-card px-4 py-2 font-mono text-meta uppercase tracking-[0.12em] transition-colors',
                aktif ? 'bg-fg text-ink' : 'border border-line text-fg hover:border-merah hover:text-merah-terang',
              )}
            >
              {t.label} <span className="opacity-60">{jumlah}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <span className="meta">Jenis</span>
        {opsiJenis.map((j) => (
          <button
            key={j} type="button"
            onClick={() => toggle('jenis', j)}
            className={cx('chip transition-colors', jenis.includes(j) ? 'border-merah text-merah-terang' : 'hover:border-fg')}
          >
            {j}
          </button>
        ))}
        <label htmlFor="dekade" className="meta ml-auto">Dekade</label>
        <select
          id="dekade" value={dekade ?? ''} onChange={(e) => set('dekade', e.target.value || null)}
          className="rounded-card border border-line bg-panel px-3 py-2 font-mono text-meta uppercase tracking-[0.12em]"
        >
          <option value="">Semua</option>
          {opsiDekade.map((d) => <option key={d} value={d}>{d}an</option>)}
        </select>
      </div>

      {hasil.length === 0 ? (
        <div className="mt-10 rounded-card border border-dashed border-line p-10">
          <p className="font-display text-h2 text-fg2">
            {tab === 'arsip' ? 'Tidak ada entri yang cocok.' : `Tidak ada acara ${tab} di arsip.`}
          </p>
          <p className="mt-4 max-w-prose text-body text-fg2">
            Seed konsep ini seluruhnya berisi peristiwa lampau. Acara lampau tidak dihapus —
            justru di situlah nilai jangka panjangnya: Jakarta Biennale 1974 hingga 2024
            bisa ditelusuri di satu tempat.
          </p>
          <p className="mt-6">
            <button type="button" onClick={() => set('tab', 'arsip')} className="tombol">Buka arsip peristiwa</button>
          </p>
        </div>
      ) : (
        <div className="mt-10">
          {kelompok.map(([d, isi]) => (
            <section key={d} aria-labelledby={`dekade-${d}`}>
              <h2
                id={`dekade-${d}`}
                className="sticky top-24 z-10 -mx-2 bg-ink/80 px-2 py-3 font-mono text-meta uppercase tracking-[0.12em] text-merah-terang backdrop-blur"
              >
                {d}an
              </h2>
              <ul className="border-t border-line">
                {isi.map((a) => (
                  <li key={a.slug}>
                    <Link
                      href={`/kalender/${a.slug}`}
                      className="grid gap-2 border-b border-line py-6 transition-colors hover:bg-panel md:grid-cols-[13rem_1fr_8rem] md:gap-6"
                    >
                      <span className="meta pt-1">
                        {rentangTanggal(a.tanggalMulai, a.tanggalSelesai, a.tahun)}
                      </span>
                      <span>
                        <span className="font-display text-h2 leading-tight">{a.nama}</span>
                        {a.tema && <span className="mt-1 block text-sm italic text-fg2">{a.tema}</span>}
                        {a.penyelenggara && <span className="mt-2 block text-sm text-fg2">{a.penyelenggara}</span>}
                      </span>
                      <span className="meta pt-1 md:text-right">{a.jenis}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
