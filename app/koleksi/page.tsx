import type { Metadata } from 'next';
import Link from 'next/link';
import { Reveal } from '@/components/Reveal';
import { koleksi } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Koleksi Tematik',
  description: 'Rangkaian kuratorial yang membaca arsip Simpul Seni dari satu sudut pandang.',
};

export default function HalamanKoleksi() {
  return (
    <>
      <header className="border-b border-line">
        <div className="shell py-20">
          <p className="meta">Mode kurasi</p>
          <h1 className="mt-4 font-display text-display">Koleksi tematik</h1>
          <p className="mt-8 max-w-prose text-body text-fg2">
            Arsip yang baik tidak hanya menyimpan, tapi juga membaca. Tiga koleksi berikut
            menyusun ulang entri yang sama dari tiga sudut yang berbeda.
          </p>
        </div>
      </header>

      <div className="shell grid gap-6 py-16 lg:grid-cols-3">
        {koleksi.map((c, i) => (
          <Reveal key={c.slug} delay={i * 0.06}>
            <Link href={`/koleksi/${c.slug}`} className="kartu group flex h-full flex-col p-7">
              <p className="meta text-teal-terang">Koleksi {String(i + 1).padStart(2, '0')}</p>
              <h2 className="mt-4 font-display text-h2 leading-tight group-hover:text-merah-terang">{c.judul}</h2>
              <p className="mt-4 text-sm leading-relaxed text-fg2">{c.pengantarKuratorial}</p>
              <p className="meta mt-auto pt-6">{c.karya.length} karya · {c.seniman.length} seniman</p>
            </Link>
          </Reveal>
        ))}
      </div>
    </>
  );
}
