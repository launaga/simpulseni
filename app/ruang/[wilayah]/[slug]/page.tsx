import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { KartuAcara } from '@/components/Kartu';
import { PenandaVerifikasi } from '@/components/PenandaVerifikasi';
import { labelJenisRuang, labelWilayah, ruang as semuaRuang } from '@/lib/data';
import { acaraDiRuang, getRuang } from '@/lib/queries';

export function generateStaticParams() {
  return semuaRuang.map((r) => ({ wilayah: r.wilayah, slug: r.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const r = getRuang(params.slug);
  return r
    ? {
        title: r.nama,
        description: r.deskripsi ?? `${labelJenisRuang[r.jenisRuang]} di ${labelWilayah[r.wilayah]}.`,
        alternates: { canonical: `/ruang/${r.wilayah}/${r.slug}` },
      }
    : {};
}

export default function DetailRuang({ params }: { params: { wilayah: string; slug: string } }) {
  const r = getRuang(params.slug);
  if (!r || r.wilayah !== params.wilayah) notFound();

  const acara = acaraDiRuang(r.slug);
  const mendatang = acara.filter((a) => a.status !== 'arsip');
  const arsip = acara.filter((a) => a.status === 'arsip');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Place',
    name: r.nama,
    ...(r.alamat ? { address: { '@type': 'PostalAddress', streetAddress: r.alamat, addressLocality: labelWilayah[r.wilayah] } } : {}),
    description: r.deskripsi,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="border-b border-line">
        <div className="shell py-16">
          <nav aria-label="Remah roti" className="meta">
            <Link href="/ruang" className="hover:text-merah-deep">Ruang Seni</Link>
            <span aria-hidden className="mx-2">/</span>
            <Link href={`/ruang/${r.wilayah}`} className="hover:text-merah-deep">{labelWilayah[r.wilayah]}</Link>
          </nav>
          <h1 className="mt-6 font-display text-display">{r.nama}</h1>
          <p className="meta mt-6">{labelJenisRuang[r.jenisRuang]}</p>
        </div>
      </header>

      <div className="shell grid gap-12 py-14 lg:grid-cols-[1.4fr_1fr]">
        <div>
          {r.deskripsi && <p className="max-w-prose text-body">{r.deskripsi}</p>}

          <div className="mt-8">
            <PenandaVerifikasi status={r.statusVerifikasiData} catatan={r.catatanVerifikasi} />
          </div>

          <section className="mt-12" aria-labelledby="acara-mendatang">
            <h2 id="acara-mendatang" className="font-display text-h2">Acara mendatang</h2>
            {mendatang.length > 0 ? (
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                {mendatang.map((a) => <KartuAcara key={a.slug} acara={a} />)}
              </div>
            ) : (
              <p className="mt-4 text-body text-slate">Belum ada acara mendatang yang tercatat.</p>
            )}
          </section>

          <section className="mt-12" aria-labelledby="arsip-acara">
            <h2 id="arsip-acara" className="font-display text-h2">Arsip acara di ruang ini</h2>
            {arsip.length > 0 ? (
              <ul className="mt-6 border-t border-line">
                {arsip.map((a) => (
                  <li key={a.slug} className="border-b border-line py-4">
                    <Link href={`/kalender/${a.slug}`} className="tautan">{a.nama}</Link>
                    <span className="ml-3 font-mono text-sm text-slate">{a.tahun}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-body text-slate">
                Belum ada peristiwa di ruang ini yang tercatat di arsip.
              </p>
            )}
          </section>
        </div>

        <aside>
          <dl className="border-t border-line">
            {[
              ['Alamat', r.alamat],
              ['Kecamatan', r.kecamatan],
              ['Wilayah', labelWilayah[r.wilayah]],
              ['Tahun berdiri', r.tahunBerdiri ? String(r.tahunBerdiri) : undefined],
              ['Jam operasional', r.jamOperasional],
              ['Kapasitas', r.kapasitas],
              ['Tiket masuk', r.tiketMasuk],
              ['Situs web', r.situsWeb],
            ].map(([label, nilai]) => (
              <div key={label} className="grid grid-cols-[8.5rem_1fr] gap-4 border-b border-line py-3">
                <dt className="meta">{label}</dt>
                <dd className="font-mono text-sm">{nilai || <span className="text-slate">Belum tercatat</span>}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </>
  );
}
