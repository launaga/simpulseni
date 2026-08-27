import type { Metadata } from 'next';
import { Suspense } from 'react';
import { DirektoriSeniman } from '@/components/DirektoriSeniman';
import { seniman } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Direktori Seniman',
  description: 'Seniman dan kolektif yang tercatat dalam arsip Simpul Seni. Saring per disiplin dan tipe.',
};

export default function HalamanSeniman() {
  return (
    <>
      <header className="border-b border-line">
        <div className="shell py-16">
          <p className="meta">Mode arsip</p>
          <h1 className="mt-4 font-display text-h1">Direktori seniman</h1>
          <p className="mt-5 max-w-prose text-body text-slate">
            Jalur peneliti: tanpa animasi, bisa dipindai mata, state filter tercermin di URL
            sehingga hasil pencarianmu bisa ditautkan dan disitasi.
          </p>
        </div>
      </header>
      <Suspense fallback={<div className="shell py-12"><p className="meta">Memuat direktori…</p></div>}>
        <DirektoriSeniman seniman={seniman} />
      </Suspense>
    </>
  );
}
