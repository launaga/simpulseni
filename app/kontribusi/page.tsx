import type { Metadata } from 'next';
import { FormKontribusi } from '@/components/FormKontribusi';

export const metadata: Metadata = {
  title: 'Kontribusi Arsip',
  description: 'Ajukan materi arsip: identitas, disiplin, tautan materi, pernyataan hak. Masuk sebagai draft, tidak langsung tayang.',
};

export default function HalamanKontribusi() {
  return (
    <>
      <header className="border-b border-line">
        <div className="shell py-16">
          <p className="meta">Ikut serta</p>
          <h1 className="mt-4 font-display text-h1">Kontribusi arsip</h1>
          <p className="mt-5 max-w-prose text-body text-slate">
            Arsip ini tumbuh dari materi yang diserahkan seniman, kolektif, dan lembaga —
            bukan dari kerja staf saja. Halaman profil yang dihasilkan adalah milikmu untuk
            dikirim ke kurator.
          </p>
        </div>
      </header>
      <div className="shell py-12"><FormKontribusi /></div>
    </>
  );
}
