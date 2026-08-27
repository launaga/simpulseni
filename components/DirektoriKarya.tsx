'use client';

import Link from 'next/link';
import { useMemo } from 'react';
import { ChipAktif, GrupFilter, RailFilter, TogglePandangan, useFilterUrl } from './KontrolFilter';
import { KartuKarya } from './Kartu';
import type { Karya, Kategori, Seniman } from '@/lib/types';
import { tahunTampil } from '@/lib/utils';

/** MODE ARSIP. Filter status_dokumentasi ada karena peneliti sering hanya butuh entri bergambar. */
export function DirektoriKarya({
  karya, kategori, seniman,
}: { karya: Karya[]; kategori: Kategori[]; seniman: Seniman[] }) {
  const { params, set, toggle, bersihkan } = useFilterUrl();

  const katTerpilih = params.getAll('kategori');
  const tagTerpilih = params.getAll('tag');
  const dokTerpilih = params.getAll('dok');
  const q = params.get('q') ?? '';
  const sort = params.get('sort') ?? 'az';
  const pandangan = (params.get('view') === 'tabel' ? 'tabel' : 'grid') as 'grid' | 'tabel';

  const namaSeniman = useMemo(
    () => new Map(seniman.map((s) => [s.slug, s.nama])), [seniman],
  );

  const opsiTag = useMemo(() => {
    const h = new Map<string, number>();
    karya.forEach((w) => w.tag.forEach((t) => h.set(t, (h.get(t) ?? 0) + 1)));
    return [...h.entries()].sort((a, b) => b[1] - a[1]).map(([nilai, jumlah]) => ({ nilai, label: nilai, jumlah }));
  }, [karya]);

  const hasil = useMemo(() => {
    let out = karya.filter((w) => {
      if (katTerpilih.length && !katTerpilih.includes(w.kategori)) return false;
      if (tagTerpilih.length && !w.tag.some((t) => tagTerpilih.includes(t))) return false;
      if (dokTerpilih.length && !dokTerpilih.includes(w.statusDokumentasi)) return false;
      if (q) {
        const teks = `${w.judul} ${w.seniman.map((s) => namaSeniman.get(s) ?? '').join(' ')}`.toLowerCase();
        if (!teks.includes(q.toLowerCase())) return false;
      }
      return true;
    });
    out = [...out].sort((a, b) => {
      if (sort === 'kronologis') return (a.tahun ?? 9999) - (b.tahun ?? 9999);
      if (sort === 'terbaru') return (b.tahun ?? 0) - (a.tahun ?? 0);
      return a.judul.localeCompare(b.judul, 'id');
    });
    return out;
  }, [karya, katTerpilih, tagTerpilih, dokTerpilih, q, sort, namaSeniman]);

  const labelKat = new Map(kategori.map((k) => [k.slug, k.nama]));
  const chips = [
    ...katTerpilih.map((v) => ({ kunci: 'kategori', nilai: v, label: labelKat.get(v) ?? v })),
    ...tagTerpilih.map((v) => ({ kunci: 'tag', nilai: v, label: v })),
    ...dokTerpilih.map((v) => ({
      kunci: 'dok', nilai: v,
      label: v === 'tersedia' ? 'Dokumentasi tersedia' : 'Dokumentasi belum tersedia',
    })),
  ];

  return (
    <div className="shell grid gap-10 py-12 lg:grid-cols-[240px_1fr]">
      <RailFilter>
        <div>
          <label htmlFor="q-karya" className="meta text-ink">Judul / seniman</label>
          <input
            id="q-karya" type="search" defaultValue={q}
            onChange={(e) => set('q', e.target.value)}
            placeholder="Cari judul karya"
            className="mt-3 w-full rounded-card border border-line bg-paper px-3 py-2 text-sm"
          />
        </div>
        <GrupFilter
          judul="Kategori" kunci="kategori" terpilih={katTerpilih} onToggle={toggle}
          opsi={kategori.map((k) => ({
            nilai: k.slug, label: k.nama, jumlah: karya.filter((w) => w.kategori === k.slug).length,
          }))}
        />
        <GrupFilter
          judul="Status dokumentasi" kunci="dok" terpilih={dokTerpilih} onToggle={toggle}
          opsi={[
            { nilai: 'tersedia', label: 'Tersedia', jumlah: karya.filter((w) => w.statusDokumentasi === 'tersedia').length },
            { nilai: 'belum_tersedia', label: 'Belum tersedia', jumlah: karya.filter((w) => w.statusDokumentasi === 'belum_tersedia').length },
          ]}
        />
        <GrupFilter judul="Tag" kunci="tag" opsi={opsiTag} terpilih={tagTerpilih} onToggle={toggle} />
      </RailFilter>

      <div>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <p className="meta" role="status" aria-live="polite">{hasil.length} dari {karya.length} entri</p>
          <div className="flex flex-wrap items-center gap-3">
            <label htmlFor="sort-karya" className="meta">Urutkan</label>
            <select
              id="sort-karya" value={sort} onChange={(e) => set('sort', e.target.value)}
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
              <caption className="sr-only">Direktori karya</caption>
              <thead>
                <tr className="border-b border-ink">
                  <th scope="col" className="py-2.5 pr-4 text-meta uppercase tracking-[0.12em]">Judul</th>
                  <th scope="col" className="py-2.5 pr-4 text-meta uppercase tracking-[0.12em]">Seniman</th>
                  <th scope="col" className="py-2.5 pr-4 text-meta uppercase tracking-[0.12em]">Tahun</th>
                  <th scope="col" className="py-2.5 pr-4 text-meta uppercase tracking-[0.12em]">Medium</th>
                  <th scope="col" className="py-2.5 text-meta uppercase tracking-[0.12em]">Kategori</th>
                </tr>
              </thead>
              <tbody>
                {hasil.map((w) => (
                  <tr key={w.slug} className="border-b border-line hover:bg-surface">
                    <td className="py-2.5 pr-4">
                      <Link href={`/karya/${w.slug}`} className="tautan">{w.judul}</Link>
                    </td>
                    <td className="py-2.5 pr-4 text-slate">
                      {w.seniman.map((s) => namaSeniman.get(s) ?? s).join(', ')}
                    </td>
                    <td className="py-2.5 pr-4 text-slate">{w.tahun ?? '—'}</td>
                    <td className="py-2.5 pr-4 text-slate">{w.medium ?? '—'}</td>
                    <td className="py-2.5 text-slate">{labelKat.get(w.kategori) ?? w.kategori}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {hasil.map((w) => <KartuKarya key={w.slug} karya={w} ukuran="sm" />)}
          </div>
        )}

        <p className="mt-10 text-sm text-slate">
          Catatan arsip: seluruh {karya.length} entri berstatus{' '}
          <span className="font-mono">dokumentasi belum tersedia</span> — reproduksi karya
          memerlukan lisensi yang belum diverifikasi.{' '}
          <Link href="/artikel/siapa-yang-memiliki-foto-karya-seni" className="tautan">
            Kenapa begitu
          </Link>.
        </p>
      </div>
    </div>
  );
}
