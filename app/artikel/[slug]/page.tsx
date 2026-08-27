import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { artikel as semuaArtikel } from '@/lib/data';
import { getArtikel, karyaDari, senimanDari } from '@/lib/queries';
import { acara } from '@/lib/data';
import { formatTanggal } from '@/lib/utils';

export function generateStaticParams() {
  return semuaArtikel.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getArtikel(params.slug);
  return p
    ? {
        title: p.judul, description: p.ringkasan,
        alternates: { canonical: `/artikel/${p.slug}` },
        openGraph: { type: 'article', title: p.judul, description: p.ringkasan, publishedTime: p.tanggal },
      }
    : {};
}

export default function DetailArtikel({ params }: { params: { slug: string } }) {
  const p = getArtikel(params.slug);
  if (!p) notFound();

  const seniman = senimanDari(p.senimanTerkait ?? []);
  const karya = karyaDari(p.karyaTerkait ?? []);
  const acaraTerkait = (p.acaraTerkait ?? []).map((s) => acara.find((a) => a.slug === s)).filter(Boolean);

  return (
    <article>
      <header className="border-b border-line">
        <div className="shell py-16">
          <nav aria-label="Remah roti" className="meta">
            <Link href="/artikel" className="hover:text-merah-deep">Artikel</Link>
          </nav>
          <h1 className="mt-6 max-w-[22ch] font-display text-display">{p.judul}</h1>
          <p className="meta mt-8">
            {p.penulis} · {formatTanggal(p.tanggal)} · {p.waktuBaca} menit baca
          </p>
        </div>
      </header>

      <div className="shell grid gap-14 py-14 lg:grid-cols-[minmax(0,68ch)_1fr]">
        <div>
          <p className="font-display text-h2 leading-snug text-ink">{p.ringkasan}</p>
          <div className="mt-10 space-y-6">
            {p.isi.map((paragraf, i) => (
              <p key={i} className="max-w-prose text-body">{paragraf}</p>
            ))}
          </div>
          <p className="mt-12 rounded-card border border-dashed border-line bg-surface p-5 text-sm leading-relaxed text-slate">
            Catatan: teks ini adalah copy penempatan untuk konsep spekulatif, disusun dari
            entri faktual di arsip. Dalam proyek nyata, bagian ini ditulis kurator.
          </p>
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          {seniman.length > 0 && (
            <section className="border-t border-line pt-5">
              <h2 className="meta text-ink">Seniman terkait</h2>
              <ul className="mt-3 space-y-2">
                {seniman.map((s) => (
                  <li key={s.slug}><Link href={`/seniman/${s.slug}`} className="tautan">{s.nama}</Link></li>
                ))}
              </ul>
            </section>
          )}
          {karya.length > 0 && (
            <section className="mt-8 border-t border-line pt-5">
              <h2 className="meta text-ink">Karya terkait</h2>
              <ul className="mt-3 space-y-2">
                {karya.map((w) => (
                  <li key={w.slug}><Link href={`/karya/${w.slug}`} className="tautan">{w.judul}</Link></li>
                ))}
              </ul>
            </section>
          )}
          {acaraTerkait.length > 0 && (
            <section className="mt-8 border-t border-line pt-5">
              <h2 className="meta text-ink">Peristiwa terkait</h2>
              <ul className="mt-3 space-y-2">
                {acaraTerkait.map((a) => (
                  <li key={a!.slug}><Link href={`/kalender/${a!.slug}`} className="tautan">{a!.nama}</Link></li>
                ))}
              </ul>
            </section>
          )}
        </aside>
      </div>
    </article>
  );
}
