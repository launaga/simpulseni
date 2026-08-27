import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Reveal } from '@/components/Reveal';
import { ScrollHorizontal } from '@/components/ScrollHorizontal';
import { KartuKarya, KartuSeniman } from '@/components/Kartu';
import { koleksi as semuaKoleksi } from '@/lib/data';
import { getKoleksi, karyaDari, senimanDari } from '@/lib/queries';

export function generateStaticParams() {
  return semuaKoleksi.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const c = getKoleksi(params.slug);
  return c
    ? { title: c.judul, description: c.pengantarKuratorial, alternates: { canonical: `/koleksi/${c.slug}` } }
    : {};
}

export default function DetailKoleksi({ params }: { params: { slug: string } }) {
  const c = getKoleksi(params.slug);
  if (!c) notFound();

  const karya = karyaDari(c.karya);
  const seniman = senimanDari(c.seniman);

  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div
          aria-hidden
          className="absolute inset-0 -z-10"
          style={{
            background:
              'radial-gradient(860px 440px at 88% 4%, rgba(255,188,0,0.2), transparent 60%),' +
              'linear-gradient(180deg,#FFFFFF 0%,#F4F7F7 100%)',
          }}
        />
        <div className="shell py-24">
          <Reveal><p className="meta">Koleksi tematik · Kurator: {c.kurator}</p></Reveal>
          <Reveal delay={0.06}><h1 className="mt-6 font-display text-display">{c.judul}</h1></Reveal>
          <Reveal delay={0.12}>
            <p className="mt-8 max-w-prose text-body text-slate">{c.pengantarKuratorial}</p>
          </Reveal>
        </div>
      </section>

      {karya.length > 0 && (
        <section className="shell py-16" aria-labelledby="karya-koleksi">
          <h2 id="karya-koleksi" className="font-display text-h1">Karya dalam koleksi</h2>
          <div className="mt-8">
            <ScrollHorizontal label={`Karya dalam koleksi ${c.judul}`}>
              {karya.map((w) => <KartuKarya key={w.slug} karya={w} />)}
            </ScrollHorizontal>
          </div>
        </section>
      )}

      {seniman.length > 0 && (
        <section className="border-t border-line bg-surface py-16" aria-labelledby="seniman-koleksi">
          <div className="shell">
            <h2 id="seniman-koleksi" className="font-display text-h1">Seniman</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {seniman.map((s) => <KartuSeniman key={s.slug} seniman={s} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
