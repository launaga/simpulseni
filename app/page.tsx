import Link from 'next/link';
import { Reveal } from '@/components/Reveal';
import { Parallax } from '@/components/Parallax';
import { JaringSimpul } from '@/components/JaringSimpul';
import { HitungNaik } from '@/components/HitungNaik';
import { ScrollHorizontal } from '@/components/ScrollHorizontal';
import { KartuAcara, KartuArtikel, KartuSeniman } from '@/components/Kartu';
import { artikel, kategori, koleksi, senimanSorotan } from '@/lib/data';
import { acaraTerurut, angkaArsip, senimanDari } from '@/lib/queries';

/** Kepala bagian: cincin simpul, label mono, judul display. */
function KepalaBagian({
  label, judul, id, anak,
}: { label: string; judul: string; id: string; anak?: React.ReactNode }) {
  return (
    <Reveal>
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6 border-t border-line pt-6">
        <div>
          <p className="simpul meta">{label}</p>
          <h2 id={id} className="mt-4 font-display text-h1">{judul}</h2>
        </div>
        {anak}
      </div>
    </Reveal>
  );
}

export default function Beranda() {
  const angka = angkaArsip();
  const sorotan = senimanDari(senimanSorotan);
  const agenda = acaraTerurut().slice(0, 3);
  const tulisan = artikel.slice(0, 3);

  return (
    <>
      {/* 1. Hero — satu pernyataan kuratorial, bukan carousel. */}
      <section className="relative overflow-hidden border-b border-line">
        <Parallax className="pointer-events-none absolute inset-0 -z-10">
          {/* Struktur arsip digambar apa adanya: node yang bertaut (§4.2 — tidak meniru karya siapa pun). */}
          <JaringSimpul className="h-[120%] w-full opacity-70" />
        </Parallax>

        <div className="shell pb-20 pt-24 md:pb-28 md:pt-36">
          <Reveal>
            <p className="simpul meta">Arsip &amp; panggung digital kesenian Jakarta</p>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="mt-8 max-w-[16ch] font-display text-display">
              Kesenian Jakarta belum pernah dicatat di{' '}
              <span className="relative whitespace-nowrap text-merah">
                satu tempat
                {/* Benang yang mengikat frasa kuncinya — simpul, harfiah. */}
                <span aria-hidden className="absolute -bottom-1 left-0 h-[3px] w-full bg-merah" />
              </span>
              .
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-10 max-w-prose text-body text-fg2">
              Simpul Seni mendokumentasikan karya, seniman, peristiwa, dan ruang —
              sekaligus memberi seniman halaman yang layak dikirim ke kurator.
              Arsipnya belum lengkap. Itulah persis alasannya ada.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="mt-12 flex flex-wrap gap-3">
              <Link href="/seniman" className="tombol">Mulai dari seniman</Link>
              <Link href="/kontribusi" className="tombol-garis">Serahkan materi arsip</Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Angka arsip — empat simpul di atas satu benang. */}
      <section className="border-b border-line" aria-labelledby="angka-arsip">
        <h2 id="angka-arsip" className="sr-only">Angka arsip</h2>
        <div className="shell grid grid-cols-2 gap-y-12 py-16 md:grid-cols-4 md:gap-x-8">
          {[
            { n: angka.seniman, l: 'Seniman & kolektif', h: '/seniman' },
            { n: angka.karya, l: 'Karya tercatat', h: '/karya' },
            { n: angka.acara, l: 'Peristiwa', h: '/kalender' },
            { n: angka.ruang, l: 'Ruang seni', h: '/ruang' },
          ].map((a, i) => (
            <Reveal key={a.l} delay={i * 0.06}>
              <Link href={a.h} className="group block md:border-l md:border-line md:pl-6">
                <p className="font-display text-h1 tabular-nums text-fg transition-colors group-hover:text-merah-terang">
                  <HitungNaik nilai={a.n} />
                </p>
                <p className="meta mt-3">{a.l}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3. Showcase kategori — scroll horizontal. */}
      <section className="shell py-24" aria-labelledby="kategori">
        <KepalaBagian
          id="kategori" label="Jelajah" judul="Lima kategori"
          anak={
            <p className="max-w-sm text-sm leading-relaxed text-fg2">
              Struktur kategori mengikuti cara ekosistem Jakarta bekerja, bukan cara
              museum Barat mengelompokkan koleksi.
            </p>
          }
        />

        <ScrollHorizontal label="Showcase kategori">
          {kategori.map((k) => (
            <Link key={k.slug} href={`/kategori/${k.slug}`} className="kartu group h-full p-7">
              <p className="font-mono text-[2.5rem] leading-none text-line transition-colors group-hover:text-merah">
                {String(k.urutan).padStart(2, '0')}
              </p>
              <h3 className="mt-6 font-display text-h2 transition-colors group-hover:text-merah-terang">{k.nama}</h3>
              <p className="mt-4 text-sm leading-relaxed text-fg2">{k.deskripsi}</p>
              <p className="meta mt-7">{k.subkategori.map((s) => s.nama).join(' · ')}</p>
            </Link>
          ))}
        </ScrollHorizontal>
      </section>

      {/* 4. Seniman dalam sorotan — sampul majalah, bukan thumbnail. */}
      <section className="border-y border-line bg-panel2 py-24" aria-labelledby="sorotan">
        <div className="shell">
          <KepalaBagian
            id="sorotan" label="Panggung" judul="Seniman dalam sorotan"
            anak={<Link href="/seniman" className="tombol-garis">Semua seniman</Link>}
          />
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
      <section className="shell py-24" aria-labelledby="koleksi">
        <KepalaBagian id="koleksi" label="Naratif kuratorial" judul="Koleksi tematik" />
        <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr] lg:items-stretch">
          <Reveal className="lg:row-span-2">
            <Link href={`/koleksi/${koleksi[0].slug}`} className="kartu group flex h-full flex-col p-7 md:p-9">
              <p className="meta text-teal-terang">Koleksi 01</p>
              <h3 className="mt-5 font-display text-h1 leading-tight transition-colors group-hover:text-merah-terang">
                {koleksi[0].judul}
              </h3>
              <p className="mt-5 text-body text-fg2">{koleksi[0].pengantarKuratorial}</p>
              <p className="meta mt-auto pt-8">
                {koleksi[0].karya.length} karya · {koleksi[0].seniman.length} seniman
              </p>
            </Link>
          </Reveal>
          {koleksi.slice(1).map((c, i) => (
            <Reveal key={c.slug} delay={(i + 1) * 0.06}>
              <Link href={`/koleksi/${c.slug}`} className="kartu group flex h-full flex-col p-7">
                <p className="meta text-teal-terang">Koleksi {String(i + 2).padStart(2, '0')}</p>
                <h3 className="mt-5 font-display text-h2 leading-tight transition-colors group-hover:text-merah-terang">
                  {c.judul}
                </h3>
                <p className="mt-5 line-clamp-3 text-sm leading-relaxed text-fg2">
                  {c.pengantarKuratorial}
                </p>
                <p className="meta mt-auto pt-8">{c.karya.length} karya · {c.seniman.length} seniman</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 6. Agenda terdekat. */}
      <section className="shell py-24" aria-labelledby="agenda">
        <KepalaBagian
          id="agenda" label="Peristiwa" judul="Dari kalender"
          anak={<Link href="/kalender" className="tombol-garis">Kalender lengkap</Link>}
        />
        <div className="grid gap-6 md:grid-cols-3">
          {agenda.map((a, i) => (
            <Reveal key={a.slug} delay={i * 0.06}>
              <KartuAcara acara={a} />
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="mt-8 max-w-prose text-sm text-fg2">
            Seluruh peristiwa dalam seed ini berstatus arsip. Acara lampau tidak dihapus —
            di situlah nilai jangka panjangnya.
          </p>
        </Reveal>
      </section>

      {/* 7. Artikel terbaru. */}
      <section className="border-t border-line bg-panel2 py-24" aria-labelledby="artikel">
        <div className="shell">
          <KepalaBagian
            id="artikel" label="Bacaan" judul="Studi kasus terbaru"
            anak={<Link href="/artikel" className="tombol-garis">Semua artikel</Link>}
          />
          <div className="grid gap-6 md:grid-cols-3">
            {tulisan.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.06}>
                <KartuArtikel artikel={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/**
       * 8. Ajakan kontribusi arsip — satu-satunya band terang di seluruh situs.
       * Halaman gelap sepanjang ini butuh tepat satu tempat yang meninggi, dan
       * inilah satu-satunya tindakan yang diminta dari pengunjung.
       */}
      <section className="bg-kuning py-24 text-ink">
        <div className="shell grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <Reveal>
            <p className="font-mono text-meta uppercase tracking-[0.12em] text-ink/70">
              Kontribusi arsip
            </p>
            <h2 className="mt-6 max-w-[14ch] font-display text-h1">
              Punya materi yang belum ada di sini?
            </h2>
            <p className="mt-6 max-w-prose text-body text-ink/80">
              Seniman, kolektif, dan lembaga bisa mengajukan materi arsip. Pengajuan
              masuk sebagai draft dan diverifikasi lebih dulu — tidak langsung tayang.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <Link
              href="/kontribusi"
              className="inline-flex items-center gap-2 rounded-kontrol bg-ink px-6 py-4 font-mono text-meta uppercase tracking-[0.12em] text-kuning transition-colors hover:bg-merah hover:text-ink"
            >
              Buka form pengajuan →
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
