'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useState, type ReactNode } from 'react';
import { cx } from '@/lib/utils';

/** State filter tercermin di URL — wajib (§8.3). */
export function useFilterUrl() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const set = useCallback(
    (kunci: string, nilai: string | null) => {
      const p = new URLSearchParams(params.toString());
      if (nilai === null || nilai === '') p.delete(kunci);
      else p.set(kunci, nilai);
      const q = p.toString();
      router.replace(q ? `${pathname}?${q}` : pathname, { scroll: false });
    },
    [params, pathname, router],
  );

  const toggle = useCallback(
    (kunci: string, nilai: string) => {
      const p = new URLSearchParams(params.toString());
      const kini = p.getAll(kunci);
      const baru = kini.includes(nilai) ? kini.filter((v) => v !== nilai) : [...kini, nilai];
      p.delete(kunci);
      baru.forEach((v) => p.append(kunci, v));
      const q = p.toString();
      router.replace(q ? `${pathname}?${q}` : pathname, { scroll: false });
    },
    [params, pathname, router],
  );

  const bersihkan = useCallback(() => router.replace(pathname, { scroll: false }), [pathname, router]);

  return { params, set, toggle, bersihkan };
}

export function GrupFilter({
  judul, kunci, opsi, terpilih, onToggle,
}: {
  judul: string; kunci: string;
  opsi: { nilai: string; label: string; jumlah?: number }[];
  terpilih: string[];
  onToggle: (kunci: string, nilai: string) => void;
}) {
  return (
    <fieldset className="border-t border-line pt-5">
      <legend className="meta text-ink">{judul}</legend>
      <div className="mt-3 space-y-1.5">
        {opsi.map((o) => (
          <label key={o.nilai} className="flex cursor-pointer items-center gap-2.5 text-sm">
            <input
              type="checkbox"
              checked={terpilih.includes(o.nilai)}
              onChange={() => onToggle(kunci, o.nilai)}
              className="h-4 w-4 shrink-0 accent-[#EB3B39]"
            />
            <span className="flex-1">{o.label}</span>
            {o.jumlah !== undefined && <span className="font-mono text-xs text-slate">{o.jumlah}</span>}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Chip filter aktif — bisa dihapus satu-satu (Bagian C). */
export function ChipAktif({
  chips, onHapus, onBersihkan,
}: {
  chips: { kunci: string; nilai: string; label: string }[];
  onHapus: (kunci: string, nilai: string) => void;
  onBersihkan: () => void;
}) {
  if (chips.length === 0) return null;
  return (
    <div className="flex flex-wrap items-center gap-2">
      {chips.map((c) => (
        <button
          key={`${c.kunci}-${c.nilai}`}
          type="button"
          onClick={() => onHapus(c.kunci, c.nilai)}
          className="chip transition-colors hover:border-merah hover:text-merah-deep"
          aria-label={`Hapus filter ${c.label}`}
        >
          {c.label}
          <span aria-hidden>×</span>
        </button>
      ))}
      <button type="button" onClick={onBersihkan} className="meta underline underline-offset-4 hover:text-merah-deep">
        Bersihkan semua
      </button>
    </div>
  );
}

export function TogglePandangan({
  pandangan, onUbah,
}: { pandangan: 'grid' | 'tabel'; onUbah: (v: 'grid' | 'tabel') => void }) {
  return (
    <div className="inline-flex rounded-card border border-line" role="group" aria-label="Tampilan hasil">
      {(['grid', 'tabel'] as const).map((v) => (
        <button
          key={v} type="button" onClick={() => onUbah(v)}
          aria-pressed={pandangan === v}
          className={cx(
            'px-4 py-2 font-mono text-meta uppercase tracking-[0.12em] transition-colors',
            pandangan === v ? 'bg-ink text-paper' : 'text-ink hover:bg-surface',
          )}
        >
          {v}
        </button>
      ))}
    </div>
  );
}

/** Rail kiri di desktop, bottom sheet di mobile. */
export function RailFilter({ children }: { children: ReactNode }) {
  const [terbuka, setTerbuka] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setTerbuka(true)}
        className="tombol-garis w-full lg:hidden"
        aria-expanded={terbuka}
      >
        Filter
      </button>

      <aside className="hidden lg:block" aria-label="Filter">
        <div className="sticky top-28 space-y-5">{children}</div>
      </aside>

      {terbuka && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-ink/40" onClick={() => setTerbuka(false)} aria-hidden />
          <div
            role="dialog" aria-modal="true" aria-label="Filter"
            className="absolute inset-x-0 bottom-0 max-h-[80vh] overflow-y-auto rounded-t-2xl bg-paper p-6"
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-display text-h2">Filter</h2>
              <button type="button" onClick={() => setTerbuka(false)} className="tombol-garis">Tutup</button>
            </div>
            <div className="space-y-5">{children}</div>
          </div>
        </div>
      )}
    </>
  );
}
