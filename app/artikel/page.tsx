import type { Metadata } from 'next';
import { KartuArtikel } from '@/components/Kartu';
import { Reveal } from '@/components/Reveal';
import { artikel } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Artikel & Studi Kasus',
  description: 'Enam telaah atas ekosistem kesenian Jakarta, ditulis dari entri di arsip ini.',
};

export default function HalamanArtikel() {
  const [utama, ...sisa] = artikel;
  return (
    <>
      <header className="border-b border-line">
        <div className="shell py-16">
          <p className="meta">Bacaan</p>
          <h1 className="mt-4 font-display text-h1">Artikel & studi kasus</h1>
        </div>
      </header>

      <div className="shell py-14">
        <Reveal><KartuArtikel artikel={utama} besar /></Reveal>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sisa.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.06}>
              <KartuArtikel artikel={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </>
  );
}
