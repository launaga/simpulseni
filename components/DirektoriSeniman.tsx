'use client';

import Link from 'next/link';
import { useMemo } from 'react';
import { ChipAktif, GrupFilter, RailFilter, TogglePandangan, useFilterUrl } from './KontrolFilter';
import { KartuSeniman } from './Kartu';
import type { Seniman } from '@/lib/types';

/** MODE ARSIP: nol animasi reveal, hasil langsung tampil (§8.3). */
export function DirektoriSeniman({ seniman }: { seniman: Seniman[] }) {
  const { params, set, toggle, bersihkan } = useFilterUrl();

  const disiplinTerpilih = params.getAll('disiplin');
  const tipeTerpilih = params.getAll('tipe');
  const q = params.get('q') ?? '';
  const sort = params.get('sort') ?? 'az';
  const pandangan = (params.get('view') === 'tabel' ? 'tabel' : 'grid') as 'grid' | 'tabel';

  const opsiDisiplin = useMemo(() => {
    const hitung = new Map<string, number>();
    seniman.forEach((s) => s.disiplin.forEach((d) => hitung.set(d, (hitung.get(d) ?? 0) + 1)));
    return [...hitung.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([nilai, jumlah]) => ({ nilai, label: nilai, jumlah }));
  }, [seniman]);

  const hasil = useMemo(() => {
    let out = seniman.filter((s) => {
      if (disiplinTerpilih.length && !s.disiplin.some((d) => disiplinTerpilih.includes(d))) return false;
      if (tipeTerpilih.length && !tipeTerpilih.includes(s.tipe)) return false;
      if (q && !`${s.nama} ${(s.namaAlias ?? []).join(' ')}`.toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
    out = [...out].sort((a, b) => {
      if (sort === 'kronologis') return (a.tahunLahir ?? 9999) - (b.tahunLahir ?? 9999);
      if (sort === 'terbaru') return (b.tahunLahir ?? 0) - (a.tahunLahir ?? 0);
      return a.nama.localeCompare(b.nama, 'id');
    });
    return out;
  }, [seniman, disiplinTerpilih, tipeTerpilih, q, sort]);

  const chips = [
    ...disiplinTerpilih.map((v) => ({ kunci: 'disiplin', nilai: v, label: v })),
    ...tipeTerpilih.map((v) => ({ kunci: 'tipe', nilai: v, label: v === 'kolektif' ? 'Kolektif' : 'Individu' })),
  ];

  return (
    <div className="shell grid gap-10 py-12 lg:grid-cols-[240px_1fr]">
      <RailFilter>
        <div>
          <label htmlFor="q-seniman" className="meta text-ink">Nama</label>
          <input
            id="q-seniman" type="search" defaultValue={q}
            onChange={(e) => set('q', e.target.value)}
            placeholder="Cari nama atau alias"
            className="mt-3 w-full rounded-card border border-line bg-paper px-3 py-2 text-sm"
          />
        </div>
        <GrupFilter
          judul="Tipe" kunci="tipe" terpilih={tipeTerpilih} onToggle={toggle}
          opsi={[
            { nilai: 'individu', label: 'Individu', jumlah: seniman.filter((s) => s.tipe === 'individu').length },
            { nilai: 'kolektif', label: 'Kolektif', jumlah: seniman.filter((s) => s.tipe === 'kolektif').length },
          ]}
        />
        <GrupFilter judul="Disiplin" kunci="disiplin" opsi={opsiDisiplin} terpilih={disiplinTerpilih} onToggle={toggle} />
      </RailFilter>

      <div>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <p className="meta" role="status" aria-live="polite">{hasil.length} dari {seniman.length} entri</p>
          <div className="flex flex-wrap items-center gap-3">
            <label htmlFor="sort-seniman" className="meta">Urutkan</label>
            <select
              id="sort-seniman" value={sort} onChange={(e) => set('sort', e.target.value)}
              className="rounded-card border border-line bg-paper px-3 py-2 font-mono text-meta uppercase tracking-[0.12em]"
            >
              <option value="az">A–Z</option>
              <option value="kronologis">Kronologis</option>
              <option value="terbaru">Terbaru</option>
            </select>
            <TogglePandangan pandangan={pandangan} onUbah={(v) => set('view', v === 'grid' ? null : v)} />
          </div>
        </div>

        <div className="mb-6"><ChipAktif chips={chips} onHapus={toggle} onBersihkan={bersihkan} /></div>

        {hasil.length === 0 ? (
          <p className="rounded-card border border-dashed border-line p-8 text-body text-slate">
            Tidak ada entri yang cocok. Longgarkan filter, atau{' '}
            <Link href="/cari" className="tautan">cari di seluruh arsip</Link>.
          </p>
        ) : pandangan === 'tabel' ? (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left font-mono text-sm">
              <caption className="sr-only">Direktori seniman</caption>
              <thead>
                <tr className="border-b border-ink">
                  <th scope="col" className="py-2.5 pr-4 text-meta uppercase tracking-[0.12em]">Nama</th>
                  <th scope="col" className="py-2.5 pr-4 text-meta uppercase tracking-[0.12em]">Tipe</th>
                  <th scope="col" className="py-2.5 pr-4 text-meta uppercase tracking-[0.12em]">Lahir</th>
                  <th scope="col" className="py-2.5 pr-4 text-meta uppercase tracking-[0.12em]">Basis</th>
                  <th scope="col" className="py-2.5 text-meta uppercase tracking-[0.12em]">Disiplin</th>
                </tr>
              </thead>
              <tbody>
                {hasil.map((s) => (
                  <tr key={s.slug} className="border-b border-line hover:bg-surface">
                    <td className="py-2.5 pr-4">
                      <Link href={`/seniman/${s.slug}`} className="tautan">{s.nama}</Link>
                    </td>
                    <td className="py-2.5 pr-4 capitalize text-slate">{s.tipe}</td>
                    <td className="py-2.5 pr-4 text-slate">{s.tahunLahir ?? '—'}</td>
                    <td className="py-2.5 pr-4 text-slate">{s.kotaBasis ?? '—'}</td>
                    <td className="py-2.5 text-slate">{s.disiplin.join(', ')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {hasil.map((s) => <KartuSeniman key={s.slug} seniman={s} />)}
          </div>
        )}
      </div>
    </div>
  );
}
