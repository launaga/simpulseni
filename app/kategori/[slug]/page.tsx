import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Reveal } from '@/components/Reveal';
import { ScrollHorizontal } from '@/components/ScrollHorizontal';
import { KartuKarya } from '@/components/Kartu';
import { karya, kategori as semuaKategori } from '@/lib/data';
import { getKategori } from '@/lib/queries';

export function generateStaticParams() {
  return semuaKategori.map((k) => ({ slug: k.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const k = getKategori(params.slug);
  return k ? { title: k.nama, description: k.deskripsi, alternates: { canonical: `/kategori/${k.slug}` } } : {};
}

/** MODE KURASI: header sinematik, subkategori sebagai showcase horizontal. */
export default function HalamanKategori({ params }: { params: { slug: string } }) {
  const k = getKategori(params.slug);
  if (!k) notFound();

  const karyaKategori = karya.filter((w) => w.kategori === k.slug);

  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div
          aria-hidden
          className="absolute inset-0 -z-10"
          style={{
            background:
              'radial-gradient(880px 460px at 85% 8%, rgba(235,59,57,0.16), transparent 62%),' +
              'radial-gradient(720px 420px at 6% 94%, rgba(1,152,166,0.18), transparent 60%),' +
              'linear-gradient(180deg,#FFFFFF 0%,#F4F7F7 100%)',
          }}
        />
        <div className="shell py-24 md:py-32">
          <Reveal><p className="meta">Kategori {String(k.urutan).padStart(2, '0')}</p></Reveal>
          <Reveal delay={0.06}><h1 className="mt-6 font-display text-display">{k.nama}</h1></Reveal>
          <Reveal delay={0.12}>
            <p className="mt-8 max-w-prose text-body text-slate">{k.deskripsi}</p>
          </Reveal>
        </div>
      </section>

      <nav aria-label="Subkategori" className="border-b border-line">
        <div className="shell flex flex-wrap gap-3 py-5">
          {k.subkategori.map((s) => (
            <a key={s.slug} href={`#${s.slug}`} className="chip hover:border-ink">{s.nama}</a>
          ))}
          <Link href={`/karya?kategori=${k.slug}`} className="meta ml-auto underline underline-offset-4 hover:text-merah-deep">
            Buka di direktori terfilter →
          </Link>
        </div>
      </nav>

      {k.subkategori.map((sub) => {
        const isi = karyaKategori.filter((w) => w.subkategori === sub.slug);
        return (
          <section key={sub.slug} id={sub.slug} className="shell scroll-mt-28 py-16" aria-labelledby={`h-${sub.slug}`}>
            <Reveal>
              <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                <h2 id={`h-${sub.slug}`} className="font-display text-h1">{sub.nama}</h2>
                <p className="meta">{isi.length} karya</p>
              </div>
            </Reveal>
            {isi.length > 0 ? (
              <ScrollHorizontal label={`Karya ${sub.nama}`}>
                {isi.map((w) => <KartuKarya key={w.slug} karya={w} />)}
              </ScrollHorizontal>
            ) : (
              <p className="rounded-card border border-dashed border-line p-8 text-body text-slate">
                Belum ada entri {sub.nama.toLowerCase()} di arsip. Subkategori ini menunggu
                kontribusi — kekosongannya ditampilkan, bukan disembunyikan.
              </p>
            )}
          </section>
        );
      })}
    </>
  );
}
