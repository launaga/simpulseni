import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Pencarian } from '@/components/Pencarian';

export const metadata: Metadata = {
  title: 'Pencarian',
  description: 'Cari seniman, karya, acara, dan ruang seni di arsip Simpul Seni.',
  robots: { index: false, follow: true },
};

export default function HalamanCari() {
  return (
    <>
      <header className="border-b border-line">
        <div className="shell py-12">
          <p className="meta">Mode arsip · nol animasi</p>
        </div>
      </header>
      <Suspense fallback={<div className="shell py-12"><p className="meta">Memuat pencarian…</p></div>}>
        <Pencarian />
      </Suspense>
    </>
  );
}
