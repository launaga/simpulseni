import type { Metadata } from 'next';
import { Suspense } from 'react';
import { DirektoriKarya } from '@/components/DirektoriKarya';
import { karya, kategori, seniman } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Direktori Karya',
  description: 'Karya yang tercatat dalam arsip Simpul Seni. Saring per kategori, tag, dan status dokumentasi.',
};

export default function HalamanKarya() {
  return (
    <>
      <header className="border-b border-line">
        <div className="shell py-16">
          <p className="meta">Mode arsip</p>
          <h1 className="mt-4 font-display text-h1">Direktori karya</h1>
          <p className="mt-5 max-w-prose text-body text-slate">
            Toggle grid dan tabel, filter status dokumentasi, sort kronologis —
            perkakas yang dibutuhkan peneliti, bukan pengunjung galeri.
          </p>
        </div>
      </header>
      <Suspense fallback={<div className="shell py-12"><p className="meta">Memuat direktori…</p></div>}>
        <DirektoriKarya karya={karya} kategori={kategori} seniman={seniman} />
      </Suspense>
    </>
  );
}
