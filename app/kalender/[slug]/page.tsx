import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Reveal } from '@/components/Reveal';
import { acara as semuaAcara, majelisJakarta } from '@/lib/data';
import { getAcara, getRuang, senimanDari } from '@/lib/queries';
import { rentangTanggal } from '@/lib/utils';

export function generateStaticParams() {
  return semuaAcara.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const a = getAcara(params.slug);
  return a
    ? {
        title: a.nama,
        description: a.deskripsi ?? `${a.nama} (${a.tahun}) — entri arsip peristiwa Simpul Seni.`,
        alternates: { canonical: `/kalender/${a.slug}` },
      }
    : {};
}

export default function DetailAcara({ params }: { params: { slug: string } }) {
  const a = getAcara(params.slug);
  if (!a) notFound();

  const ruang = a.ruang.map(getRuang).filter(Boolean);
  const pengisi = senimanDari(a.pengisiAcara ?? []);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: a.nama,
    ...(a.tanggalMulai ? { startDate: a.tanggalMulai } : {}),
    ...(a.tanggalSelesai ? { endDate: a.tanggalSelesai } : {}),
    description: a.deskripsi,
    eventStatus: 'https://schema.org/EventScheduled',
    ...(a.penyelenggara ? { organizer: { '@type': 'Organization', name: a.penyelenggara } } : {}),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="border-b border-line">
        <div className="shell py-16">
          <nav aria-label="Remah roti" className="meta">
            <Link href="/kalender" className="hover:text-merah-deep">Kalender</Link>
            <span aria-hidden className="mx-2">/</span>
            <span>{a.tahun}</span>
          </nav>
          <Reveal>
            <h1 className="mt-6 font-display text-display">{a.nama}</h1>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="meta mt-6">
              {rentangTanggal(a.tanggalMulai, a.tanggalSelesai, a.tahun)} · {a.jenis} · {a.status}
            </p>
          </Reveal>
          {a.tema && (
            <Reveal delay={0.1}>
              <p className="mt-4 font-display text-h2 italic text-slate">{a.tema}</p>
            </Reveal>
          )}
        </div>
      </header>

      <div className="shell grid gap-12 py-14 lg:grid-cols-[1.4fr_1fr]">
        <div>
          {a.deskripsi && <p className="max-w-prose text-body">{a.deskripsi}</p>}

          {a.catatanVerifikasi && (
            <div className="mt-8 rounded-card border-l-2 border-merah bg-merah/5 p-5">
              <p className="meta text-ink">Konflik antar sumber</p>
              <p className="mt-2 max-w-prose text-sm leading-relaxed text-slate">{a.catatanVerifikasi}</p>
            </div>
          )}

          {a.slug === 'jakarta-biennale-2024' && (
            <section className="mt-10" aria-labelledby="majelis">
              <h2 id="majelis" className="meta text-ink">Kolektif dalam Majelis Jakarta (tercatat)</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {majelisJakarta.map((m) => <li key={m} className="chip">{m}</li>)}
              </ul>
            </section>
          )}

          {pengisi.length > 0 && (
            <section className="mt-10" aria-labelledby="pengisi">
              <h2 id="pengisi" className="meta text-ink">Pengisi acara</h2>
              <ul className="mt-4 space-y-2">
                {pengisi.map((s) => (
                  <li key={s.slug}><Link href={`/seniman/${s.slug}`} className="tautan">{s.nama}</Link></li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <aside>
          <dl className="border-t border-line">
            {[
              ['Penyelenggara', a.penyelenggara],
              ['Edisi', a.edisi],
              ['Kurator', a.kurator?.join(', ')],
              ['Kapasitas tiket', a.kapasitasTiket ? String(a.kapasitasTiket) : undefined],
              ['Harga tiket', a.hargaTiket],
            ].map(([label, nilai]) => (
              <div key={label} className="grid grid-cols-[8rem_1fr] gap-4 border-b border-line py-3">
                <dt className="meta">{label}</dt>
                <dd className="font-mono text-sm">
                  {nilai || <span className="text-slate">Belum tercatat</span>}
                </dd>
              </div>
            ))}
          </dl>

          <h2 className="meta mt-8 text-ink">Ruang</h2>
          {ruang.length > 0 ? (
            <ul className="mt-3 space-y-2">
              {ruang.map((r) => (
                <li key={r!.slug}>
                  <Link href={`/ruang/${r!.wilayah}/${r!.slug}`} className="tautan">{r!.nama}</Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-slate">
              Ruang penyelenggaraan belum tercatat di arsip.
            </p>
          )}

          {a.vendor && a.vendor.length > 0 && (
            <>
              <h2 className="meta mt-8 text-ink">Vendor</h2>
              <ul className="mt-3 space-y-1 font-mono text-sm">
                {a.vendor.map((v) => (
                  <li key={v.nama}>{v.nama} <span className="text-slate">· {v.peran}</span></li>
                ))}
              </ul>
            </>
          )}

          <h2 className="meta mt-8 text-ink">Dokumentasi pasca-acara</h2>
          <p className="mt-3 text-sm text-slate">
            {a.dokumentasi?.length
              ? `${a.dokumentasi.length} berkas`
              : 'Belum ada dokumentasi yang diserahkan ke arsip.'}
          </p>
        </aside>
      </div>
    </>
  );
}
