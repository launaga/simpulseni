import Link from 'next/link';
import { Reveal } from '@/components/Reveal';
import { Parallax } from '@/components/Parallax';
import { HitungNaik } from '@/components/HitungNaik';
import { ScrollHorizontal } from '@/components/ScrollHorizontal';
import { KartuAcara, KartuArtikel, KartuSeniman } from '@/components/Kartu';
import { artikel, kategori, koleksi, senimanSorotan } from '@/lib/data';
import { acaraTerurut, angkaArsip, senimanDari } from '@/lib/queries';

export default function Beranda() {
  const angka = angkaArsip();
  const sorotan = senimanDari(senimanSorotan);
  const agenda = acaraTerurut().slice(0, 3);
  const tulisan = artikel.slice(0, 3);

  return (
    <>
      {/* 1. Hero — satu pernyataan kuratorial, bukan carousel. */}
      <section className="relative overflow-hidden border-b border-line">
        <Parallax className="absolute inset-0 -z-10">
          {/* Lapis atmosferik prosedural — tidak meniru karya siapa pun (§4.2). */}
          <div
            aria-hidden
            className="h-[120%] w-full"
            style={{
              background:
                'radial-gradient(1100px 520px at 78% 10%, rgba(1,152,166,0.16), transparent 62%),' +
                'radial-gradient(820px 480px at 8% 92%, rgba(235,59,57,0.14), transparent 60%),' +
                'linear-gradient(180deg, #FFFFFF 0%, #F4F7F7 100%)',
            }}
          />
        </Parallax>

        <div className="shell py-24 md:py-36">
          <Reveal>
            <p className="meta">Arsip & panggung digital kesenian Jakarta</p>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="mt-7 max-w-[19ch] font-display text-display">
              Kesenian Jakarta belum pernah dicatat di <span className="text-merah">satu tempat</span>.
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-8 max-w-prose text-body text-slate">
              Simpul Seni mendokumentasikan karya, seniman, peristiwa, dan ruang —
              sekaligus memberi seniman halaman yang layak dikirim ke kurator.
              Arsipnya belum lengkap. Itulah persis alasannya ada.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="mt-11 flex flex-wrap gap-3">
              <Link href="/seniman" className="tombol">Mulai dari seniman</Link>
              <Link href="/kontribusi" className="tombol-garis">Serahkan materi arsip</Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Angka arsip — hitung naik sekali. */}
      <section className="border-b border-line" aria-labelledby="angka-arsip">
        <h2 id="angka-arsip" className="sr-only">Angka arsip</h2>
        <div className="shell grid grid-cols-2 gap-y-10 py-14 md:grid-cols-4">
          {[
            { n: angka.seniman, l: 'Seniman & kolektif', h: '/seniman' },
            { n: angka.karya, l: 'Karya tercatat', h: '/karya' },
            { n: angka.acara, l: 'Peristiwa', h: '/kalender' },
            { n: angka.ruang, l: 'Ruang seni', h: '/ruang' },
          ].map((a, i) => (
            <Reveal key={a.l} delay={i * 0.06}>
              <Link href={a.h} className="group block">
                <p className="font-display text-h1 text-ink group-hover:text-merah-deep">
                  <HitungNaik nilai={a.n} />
                </p>
                <p className="meta mt-2">{a.l}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3. Showcase kategori — scroll horizontal. */}
      <section className="shell py-20" aria-labelledby="kategori">
        <Reveal>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="meta">Jelajah</p>
              <h2 id="kategori" className="mt-3 font-display text-h1">Lima kategori</h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-slate">
              Struktur kategori mengikuti cara ekosistem Jakarta bekerja, bukan cara
              museum Barat mengelompokkan koleksi.
            </p>
          </div>
        </Reveal>

        <ScrollHorizontal label="Showcase kategori">
          {kategori.map((k) => (
            <Link key={k.slug} href={`/kategori/${k.slug}`} className="kartu group h-full p-6">
              <p className="meta text-teal-deep">{String(k.urutan).padStart(2, '0')}</p>
              <h3 className="mt-4 font-display text-h2 group-hover:text-merah-deep">{k.nama}</h3>
              <p className="mt-4 text-sm leading-relaxed text-slate">{k.deskripsi}</p>
              <p className="meta mt-6">{k.subkategori.map((s) => s.nama).join(' · ')}</p>
            </Link>
          ))}
        </ScrollHorizontal>
      </section>

      {/* 4. Seniman dalam sorotan — sampul majalah, bukan thumbnail. */}
      <section className="border-y border-line bg-surface py-20" aria-labelledby="sorotan">
        <div className="shell">
          <Reveal>
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="meta">Panggung</p>
                <h2 id="sorotan" className="mt-3 font-display text-h1">Seniman dalam sorotan</h2>
              </div>
              <Link href="/seniman" className="tombol-garis">Semua seniman</Link>
            </div>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {sorotan.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.06}>
                <KartuSeniman seniman={s} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Koleksi tematik — asimetris besar-kecil-kecil. */}
      <section className="shell py-20" aria-labelledby="koleksi">
        <Reveal>
          <p className="meta">Naratif kuratorial</p>
          <h2 id="koleksi" className="mt-3 font-display text-h1">Koleksi tematik</h2>
        </Reveal>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {koleksi.map((c, i) => (
            <Reveal key={c.slug} delay={i * 0.06} className={i === 0 ? 'lg:row-span-2' : undefined}>
              <Link href={`/koleksi/${c.slug}`} className="kartu group flex h-full flex-col p-6 md:p-8">
                <p className="meta text-teal-deep">Koleksi {String(i + 1).padStart(2, '0')}</p>
                <h3 className={`mt-4 font-display leading-tight group-hover:text-merah-deep ${i === 0 ? 'text-h1' : 'text-h2'}`}>
                  {c.judul}
                </h3>
                <p className={`mt-4 text-slate ${i === 0 ? 'text-body' : 'line-clamp-3 text-sm leading-relaxed'}`}>
                  {c.pengantarKuratorial}
                </p>
                <p className="meta mt-auto pt-6">{c.karya.length} karya · {c.seniman.length} seniman</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 6. Agenda terdekat. */}
      <section className="shell py-20" aria-labelledby="agenda">
        <Reveal>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="meta">Peristiwa</p>
              <h2 id="agenda" className="mt-3 font-display text-h1">Dari kalender</h2>
            </div>
            <Link href="/kalender" className="tombol-garis">Kalender lengkap</Link>
          </div>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-3">
          {agenda.map((a, i) => (
            <Reveal key={a.slug} delay={i * 0.06}>
              <KartuAcara acara={a} />
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="mt-6 text-sm text-slate">
            Seluruh peristiwa dalam seed ini berstatus arsip. Acara lampau tidak dihapus —
            di situlah nilai jangka panjangnya.
          </p>
        </Reveal>
      </section>

      {/* 7. Artikel terbaru. */}
      <section className="border-t border-line bg-surface py-20" aria-labelledby="artikel">
        <div className="shell">
          <Reveal>
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="meta">Bacaan</p>
                <h2 id="artikel" className="mt-3 font-display text-h1">Studi kasus terbaru</h2>
              </div>
              <Link href="/artikel" className="tombol-garis">Semua artikel</Link>
            </div>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {tulisan.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.06}>
                <KartuArtikel artikel={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Ajakan kontribusi arsip. */}
      <section className="bg-ink py-24 text-paper">
        <div className="shell grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <Reveal>
            <p className="font-mono text-meta uppercase tracking-[0.12em] text-kuning">
              Kontribusi arsip
            </p>
            <h2 className="mt-5 max-w-[16ch] font-display text-h1">
              Punya materi yang belum ada di sini?
            </h2>
            <p className="mt-6 max-w-prose text-body text-paper/75">
              Seniman, kolektif, dan lembaga bisa mengajukan materi arsip. Pengajuan
              masuk sebagai draft dan diverifikasi lebih dulu — tidak langsung tayang.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <Link
              href="/kontribusi"
              className="inline-flex items-center gap-2 rounded-card bg-kuning px-6 py-4 font-mono text-meta uppercase tracking-[0.12em] text-ink transition-colors hover:bg-paper"
            >
              Buka form pengajuan →
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
