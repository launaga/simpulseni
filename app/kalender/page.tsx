import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Kalender } from '@/components/Kalender';
import { acara } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Kalender Seni',
  description: 'Peristiwa kesenian Jakarta — mendatang, berlangsung, dan arsip. Jakarta Biennale 1974–2024 dalam satu lini masa.',
};

export default function HalamanKalender() {
  return (
    <>
      <header className="border-b border-line">
        <div className="shell py-16">
          <p className="meta">Peristiwa</p>
          <h1 className="mt-4 font-display text-h1">Kalender seni</h1>
          <p className="mt-5 max-w-prose text-body text-slate">
            Acara lampau tidak dihapus. Kalender ini sekaligus arsip peristiwa — itulah
            yang membuat Jakarta Biennale 1974 sampai 2024 bisa ditelusuri di satu tempat.
          </p>
        </div>
      </header>
      <Suspense fallback={<div className="shell py-12"><p className="meta">Memuat kalender…</p></div>}>
        <Kalender acara={acara} />
      </Suspense>
    </>
  );
}
