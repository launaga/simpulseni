import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Reveal } from '@/components/Reveal';
import { PlaceholderKarya } from '@/components/PlaceholderKarya';
import { KartuKarya } from '@/components/Kartu';
import { BlokSitasi } from '@/components/BlokSitasi';
import { karya as semuaKarya, kategori } from '@/lib/data';
import { getKarya, karyaOleh, karyaSerupa, koleksiBerisiKarya, senimanDari } from '@/lib/queries';
import { nomorInventaris, tahunTampil } from '@/lib/utils';

export function generateStaticParams() {
  return semuaKarya.map((w) => ({ slug: w.slug }));
}

const LABEL_LISENSI: Record<string, string> = {
  milik_dkj: 'Milik DKJ',
  izin_seniman: 'Izin seniman',
  izin_ahli_waris: 'Izin ahli waris',
  domain_publik: 'Domain publik',
  belum_diverifikasi: 'Belum diverifikasi',
};

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const w = getKarya(params.slug);
  if (!w) return {};
  const penulis = senimanDari(w.seniman).map((s) => s.nama).join(', ');
  return {
    title: w.judul,
    description: w.deskripsi ?? `${w.judul}${penulis ? ` — ${penulis}` : ''}. Entri arsip Simpul Seni.`,
    alternates: { canonical: `/karya/${w.slug}` },
  };
}

export default function DetailKarya({ params }: { params: { slug: string } }) {
  const w = getKarya(params.slug);
  if (!w) notFound();

  const penulis = senimanDari(w.seniman);
  const kat = kategori.find((k) => k.slug === w.kategori);
  const lain = penulis.flatMap((p) => karyaOleh(p.slug)).filter((x) => x.slug !== w.slug).slice(0, 4);
  const serupa = karyaSerupa(w);
  const dalamKoleksi = koleksiBerisiKarya(w.slug);

  const sitasi = `${penulis.map((p) => p.nama).join(', ') || '[Seniman belum tercatat]'}. "${w.judul}"${
    w.tahun ? `, ${w.tahun}` : ''
  }. Simpul Seni — Arsip Kesenian Jakarta. No. inventaris ${nomorInventaris(w.judul)}. Diakses ${new Date().getFullYear()}.`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'VisualArtwork',
    name: w.judul,
    creator: penulis.map((p) => ({ '@type': p.tipe === 'kolektif' ? 'Organization' : 'Person', name: p.nama })),
    ...(w.tahun ? { dateCreated: String(w.tahun) } : {}),
    ...(w.medium ? { artMedium: w.medium } : {}),
    ...(w.dimensi ? { size: w.dimensi } : {}),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="shell py-12">
        <nav aria-label="Remah roti" className="meta">
          <Link href="/karya" className="hover:text-merah-deep">Karya</Link>
          <span aria-hidden className="mx-2">/</span>
          <span>{w.judul}</span>
        </nav>

        {/* Dua kolom: gambar besar | panel metadata sticky. */}
        <div className="mt-10 grid gap-12 lg:grid-cols-[1.35fr_1fr]">
          <Reveal>
            <figure>
              <PlaceholderKarya judul={w.judul} ukuran="lg" />
              <figcaption className="mt-4 text-sm leading-relaxed text-slate">
                Dokumentasi karya ini belum tersedia di arsip. Gambar di atas adalah
                penanda prosedural yang dihasilkan dari judul karya — bukan reproduksi,
                dan bukan representasi visual karya yang sebenarnya.
              </figcaption>
            </figure>
          </Reveal>

          <div>
            <div className="lg:sticky lg:top-28">
              <h1 className="font-display text-h1 leading-tight">{w.judul}</h1>
              {penulis.length > 0 && (
                <p className="mt-4 text-body">
                  {penulis.map((p, i) => (
                    <span key={p.slug}>
                      {i > 0 && ', '}
                      <Link href={`/seniman/${p.slug}`} className="tautan">{p.nama}</Link>
                    </span>
                  ))}
                </p>
              )}
              {w.deskripsi && <p className="mt-6 text-body text-slate">{w.deskripsi}</p>}

              <dl className="mt-8 border-t border-line">
                {[
                  ['Tahun', tahunTampil(w.tahun, w.tahunPerkiraan)],
                  ['Medium', w.medium],
                  ['Dimensi', w.dimensi],
                  ['Kategori', kat?.nama],
                  ['Lokasi koleksi', w.lokasiKoleksi],
                  ['Kredit foto', w.kreditFoto],
                  ['Status lisensi', LABEL_LISENSI[w.statusLisensi]],
                  ['No. inventaris', nomorInventaris(w.judul)],
                ].map(([label, nilai]) => (
                  <div key={label} className="grid grid-cols-[9rem_1fr] gap-4 border-b border-line py-3">
                    <dt className="meta">{label}</dt>
                    <dd className="font-mono text-sm">{nilai || <span className="text-slate">Belum tercatat</span>}</dd>
                  </div>
                ))}
              </dl>

              {w.tag.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {w.tag.map((t) => (
                    <Link key={t} href={`/tag/${t}`} className="chip hover:border-ink">#{t}</Link>
                  ))}
                </div>
              )}

              <div className="mt-8"><BlokSitasi sitasi={sitasi} /></div>
            </div>
          </div>
        </div>
      </div>

      {lain.length > 0 && (
        <section className="border-t border-line py-16" aria-labelledby="karya-lain">
          <div className="shell">
            <h2 id="karya-lain" className="font-display text-h2">Karya lain seniman ini</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {lain.map((x) => <KartuKarya key={x.slug} karya={x} ukuran="sm" />)}
            </div>
          </div>
        </section>
      )}

      {serupa.length > 0 && (
        <section className="border-t border-line bg-surface py-16" aria-labelledby="karya-serupa">
          <div className="shell">
            <h2 id="karya-serupa" className="font-display text-h2">Karya serupa</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {serupa.map((x) => <KartuKarya key={x.slug} karya={x} ukuran="sm" />)}
            </div>
          </div>
        </section>
      )}

      {dalamKoleksi.length > 0 && (
        <section className="shell border-t border-line py-12">
          <h2 className="meta text-ink">Koleksi terkait</h2>
          <ul className="mt-4 space-y-2">
            {dalamKoleksi.map((c) => (
              <li key={c.slug}><Link href={`/koleksi/${c.slug}`} className="tautan">{c.judul}</Link></li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
