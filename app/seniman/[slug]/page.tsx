import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Reveal } from '@/components/Reveal';
import { ScrollHorizontal } from '@/components/ScrollHorizontal';
import { KartuSeniman } from '@/components/Kartu';
import { PlaceholderKarya } from '@/components/PlaceholderKarya';
import { TombolBagikan } from '@/components/TombolBagikan';
import { seniman as semuaSeniman } from '@/lib/data';
import { acaraSeniman, getSeniman, karyaOleh, senimanTerkait } from '@/lib/queries';
import { rentangTanggal, tahunTampil } from '@/lib/utils';

export function generateStaticParams() {
  return semuaSeniman.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const s = getSeniman(params.slug);
  if (!s) return {};
  const judul = s.nama;
  const deskripsi = s.bioSingkat ?? `${s.disiplin.join(', ')} — entri arsip Simpul Seni.`;
  return {
    title: judul,
    description: deskripsi,
    alternates: { canonical: `/seniman/${s.slug}` },
    openGraph: {
      title: judul, description: deskripsi, type: 'profile',
      url: `/seniman/${s.slug}`,
      images: [{ url: `/seniman/${s.slug}/opengraph-image`, width: 1200, height: 630 }],
    },
  };
}

export default function ProfilSeniman({ params }: { params: { slug: string } }) {
  const s = getSeniman(params.slug);
  if (!s) notFound();

  const karya = karyaOleh(s.slug);
  const acara = acaraSeniman(s.slug);
  const terkait = senimanTerkait(s);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': s.tipe === 'kolektif' ? 'Organization' : 'Person',
    name: s.nama,
    alternateName: s.namaAlias,
    description: s.bioSingkat,
    ...(s.tipe === 'individu' && s.tahunLahir ? { birthDate: String(s.tahunLahir) } : {}),
    ...(s.kotaLahir ? { birthPlace: s.kotaLahir } : {}),
    url: `/seniman/${s.slug}`,
  };

  // Garis waktu: kelahiran → karya kunci → pameran penting.
  const garisWaktu = [
    ...(s.tahunLahir
      ? [{ tahun: String(s.tahunLahir), teks: s.tipe === 'kolektif' ? 'Kolektif dibentuk' : `Lahir${s.kotaLahir ? ` di ${s.kotaLahir}` : ''}`, jenis: 'hidup' as const }]
      : []),
    ...karya.filter((w) => w.tahun).map((w) => ({ tahun: String(w.tahun), teks: w.judul, jenis: 'karya' as const, href: `/karya/${w.slug}` })),
    ...s.cvPameran.filter((c) => c.tahun).map((c) => ({ tahun: c.tahun!, teks: c.judul, jenis: 'pameran' as const })),
  ].sort((a, b) => Number(a.tahun) - Number(b.tahun));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* 1. Hero — nama besar, latar atmosferik. */}
      <section className="relative overflow-hidden border-b border-line">
        <div
          aria-hidden
          className="absolute inset-0 -z-10"
          style={{
            background:
              'radial-gradient(900px 460px at 82% 6%, rgba(255,188,0,0.18), transparent 60%),' +
              'radial-gradient(760px 420px at 4% 96%, rgba(1,152,166,0.16), transparent 62%),' +
              'linear-gradient(180deg,#FFFFFF 0%,#F4F7F7 100%)',
          }}
        />
        <div className="shell py-20 md:py-28">
          <Reveal>
            <nav aria-label="Remah roti" className="meta">
              <Link href="/seniman" className="hover:text-merah-deep">Seniman</Link>
              <span aria-hidden className="mx-2">/</span>
              <span>{s.nama}</span>
            </nav>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="mt-7 font-display text-display">{s.nama}</h1>
          </Reveal>
          {s.namaAlias && s.namaAlias.length > 0 && (
            <Reveal delay={0.09}>
              <p className="mt-3 text-body italic text-slate">juga dikenal sebagai {s.namaAlias.join(', ')}</p>
            </Reveal>
          )}
          <Reveal delay={0.12}>
            <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-6">
              <div>
                <dt className="meta">Disiplin</dt>
                <dd className="mt-1.5 text-body">{s.disiplin.join(', ')}</dd>
              </div>
              <div>
                <dt className="meta">{s.tipe === 'kolektif' ? 'Dibentuk' : 'Tahun lahir'}</dt>
                <dd className="mt-1.5 text-body">
                  {s.tanggalLahir ?? (s.tahunLahir ? String(s.tahunLahir) : 'Belum tercatat')}
                  {s.tahunWafat ? `–${s.tahunWafat}` : ''}
                </dd>
              </div>
              <div>
                <dt className="meta">Kota basis</dt>
                <dd className="mt-1.5 text-body">{s.kotaBasis ?? 'Belum tercatat'}</dd>
              </div>
              <div>
                <dt className="meta">Tipe</dt>
                <dd className="mt-1.5 text-body capitalize">{s.tipe}</dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </section>

      {/* 2. Artist statement — tipografi besar, lebar baca sempit. */}
      <section className="shell py-20" aria-labelledby="pernyataan">
        <Reveal>
          <h2 id="pernyataan" className="meta">Artist statement</h2>
          {s.artistStatement ? (
            <blockquote className="mt-8 max-w-[24ch] font-display text-h1 leading-tight">
              {s.artistStatement}
            </blockquote>
          ) : (
            <div className="mt-8 max-w-prose rounded-card border border-dashed border-line bg-surface p-8">
              <p className="font-display text-h2 leading-tight text-slate">
                Pernyataan seniman belum diserahkan ke arsip.
              </p>
              <p className="mt-5 text-sm leading-relaxed text-slate">
                Simpul Seni tidak menuliskan pernyataan atas nama siapa pun. Field ini
                terisi hanya bila senimannya sendiri, ahli waris, atau lembaga yang
                mewakilinya menyerahkannya lewat{' '}
                <Link href="/kontribusi" className="tautan">form kontribusi</Link>.
              </p>
            </div>
          )}
          {s.bioSingkat && (
            <p className="mt-10 max-w-prose text-body text-slate">{s.bioSingkat}</p>
          )}
          {s.bioPanjang && <p className="mt-5 max-w-prose text-body text-slate">{s.bioPanjang}</p>}
        </Reveal>
      </section>

      {/* 3. Karya — scroll horizontal besar. Ini panggungnya. */}
      <section className="border-y border-line bg-surface py-20" aria-labelledby="karya">
        <div className="shell">
          <Reveal>
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="meta">Panggung</p>
                <h2 id="karya" className="mt-3 font-display text-h1">Karya tercatat</h2>
              </div>
              <p className="meta">{karya.length} entri</p>
            </div>
          </Reveal>

          {karya.length > 0 ? (
            <ScrollHorizontal label={`Karya ${s.nama}`} lebarKartu="w-[80vw] sm:w-[58vw] lg:w-[44vw]">
              {karya.map((w) => (
                <Link key={w.slug} href={`/karya/${w.slug}`} className="kartu group h-full">
                  <div className="kartu-gambar">
                    <PlaceholderKarya judul={w.judul} ukuran="lg" />
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-h2 leading-tight group-hover:text-merah-deep">{w.judul}</h3>
                    <p className="meta mt-4">
                      {tahunTampil(w.tahun, w.tahunPerkiraan)}
                      {w.medium ? ` · ${w.medium}` : ''}
                      {w.dimensi ? ` · ${w.dimensi}` : ''}
                    </p>
                    {w.deskripsi && (
                      <p className="mt-4 max-w-prose text-sm leading-relaxed text-slate">{w.deskripsi}</p>
                    )}
                  </div>
                </Link>
              ))}
            </ScrollHorizontal>
          ) : (
            <p className="max-w-prose rounded-card border border-dashed border-line bg-paper p-8 text-body text-slate">
              Belum ada karya {s.nama} yang tercatat di arsip ini. Kekosongan ini nyata,
              bukan penyaringan.
            </p>
          )}
        </div>
      </section>

      {/* 4. Garis waktu vertikal. */}
      {garisWaktu.length > 0 && (
        <section className="shell py-20" aria-labelledby="garis-waktu">
          <Reveal>
            <p className="meta">Kronologi</p>
            <h2 id="garis-waktu" className="mt-3 font-display text-h1">Garis waktu</h2>
          </Reveal>
          <ol className="mt-10 max-w-2xl border-l border-line">
            {garisWaktu.map((g, i) => (
              <Reveal key={`${g.tahun}-${i}`} delay={Math.min(i * 0.06, 0.3)}>
                <li className="relative py-5 pl-8">
                  <span
                    aria-hidden
                    className={`absolute -left-[4.5px] top-8 h-2 w-2 rounded-full ${
                      g.jenis === 'karya' ? 'bg-merah' : g.jenis === 'pameran' ? 'bg-teal' : 'bg-kuning'
                    }`}
                  />
                  <p className="meta">{g.tahun}</p>
                  <p className="mt-1.5 text-body">
                    {'href' in g && g.href ? <Link href={g.href} className="tautan">{g.teks}</Link> : g.teks}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </section>
      )}

      {/* 5. CV pameran / penghargaan / representasi — tabel padat, mono. */}
      <section className="shell py-20" aria-labelledby="cv">
        <Reveal>
          <p className="meta">Rekam jejak</p>
          <h2 id="cv" className="mt-3 font-display text-h1">CV</h2>
        </Reveal>

        <div className="mt-10 grid gap-12 lg:grid-cols-2">
          <div>
            <h3 className="meta text-ink">Pameran</h3>
            {s.cvPameran.length > 0 ? (
              <table className="mt-4 w-full border-collapse text-left font-mono text-sm">
                <caption className="sr-only">Riwayat pameran {s.nama}</caption>
                <thead>
                  <tr className="border-b border-line">
                    <th scope="col" className="w-20 py-2 text-meta uppercase tracking-[0.12em] text-slate">Tahun</th>
                    <th scope="col" className="py-2 text-meta uppercase tracking-[0.12em] text-slate">Judul / tempat</th>
                  </tr>
                </thead>
                <tbody>
                  {s.cvPameran.map((c, i) => (
                    <tr key={i} className="border-b border-line align-top">
                      <td className="py-3 text-slate">{c.tahun ?? '—'}</td>
                      <td className="py-3">
                        {c.judul}
                        {c.tempat && <span className="block text-slate">{c.tempat}</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p className="mt-4 text-sm text-slate">Belum tercatat di arsip.</p>
            )}
          </div>

          <div className="space-y-10">
            <div>
              <h3 className="meta text-ink">Penghargaan</h3>
              {s.penghargaan.length > 0 ? (
                <ul className="mt-4 space-y-2 font-mono text-sm">
                  {s.penghargaan.map((p, i) => (
                    <li key={i} className="border-b border-line py-2">
                      <span className="text-slate">{p.tahun ?? '—'}</span> · {p.judul}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 text-sm text-slate">Belum tercatat di arsip.</p>
              )}
            </div>

            <div>
              <h3 className="meta text-ink">Representasi galeri</h3>
              <p className="mt-4 font-mono text-sm">
                {s.representasiGaleri ?? <span className="text-slate">Belum tercatat di arsip.</span>}
              </p>
            </div>

            {s.anggota && s.anggota.length > 0 && (
              <div>
                <h3 className="meta text-ink">Anggota kolektif</h3>
                <ul className="mt-4 space-y-2 font-mono text-sm">
                  {s.anggota.map((a) => (
                    <li key={a.nama} className="border-b border-line py-2">
                      {a.nama}
                      {a.catatan && <span className="block text-slate">{a.catatan}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 6. Acara yang diikuti. */}
      {acara.length > 0 && (
        <section className="shell py-12" aria-labelledby="acara-seniman">
          <h2 id="acara-seniman" className="meta text-ink">Acara yang diikuti</h2>
          <ul className="mt-4 space-y-2">
            {acara.map((a) => (
              <li key={a.slug}>
                <Link href={`/kalender/${a.slug}`} className="tautan">
                  {a.nama}
                </Link>
                <span className="ml-2 font-mono text-sm text-slate">
                  {rentangTanggal(a.tanggalMulai, a.tanggalSelesai, a.tahun)}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* 7. Tautan eksternal + bagikan. */}
      <section className="shell border-t border-line py-12">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="meta">Tautan</p>
            {s.tautanEksternal && s.tautanEksternal.length > 0 ? (
              <ul className="mt-3 flex flex-wrap gap-4">
                {s.tautanEksternal.map((t) => (
                  <li key={t.url}>
                    <a href={t.url} className="tautan" rel="noopener noreferrer" target="_blank">{t.label}</a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-slate">Belum ada tautan eksternal di arsip.</p>
            )}
          </div>
          <TombolBagikan judul={s.nama} path={`/seniman/${s.slug}`} />
        </div>
      </section>

      {/* 8. Seniman terkait. */}
      {terkait.length > 0 && (
        <section className="border-t border-line bg-surface py-20" aria-labelledby="terkait">
          <div className="shell">
            <p className="meta">Disiplin beririsan</p>
            <h2 id="terkait" className="mt-3 font-display text-h1">Seniman terkait</h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {terkait.map((t) => <KartuSeniman key={t.slug} seniman={t} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
