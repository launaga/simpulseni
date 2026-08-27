import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { KartuRuang } from '@/components/Kartu';
import { labelWilayah } from '@/lib/data';
import { ruangDi } from '@/lib/queries';
import type { Wilayah } from '@/lib/types';

const WILAYAH: Wilayah[] = ['pusat', 'utara', 'barat', 'selatan', 'timur'];

export function generateStaticParams() {
  return WILAYAH.map((wilayah) => ({ wilayah }));
}

export function generateMetadata({ params }: { params: { wilayah: string } }): Metadata {
  const w = params.wilayah as Wilayah;
  if (!WILAYAH.includes(w)) return {};
  return {
    title: `Ruang Seni ${labelWilayah[w]}`,
    description: `Ruang seni yang tercatat di ${labelWilayah[w]}.`,
    alternates: { canonical: `/ruang/${w}` },
  };
}

export default function HalamanWilayah({ params }: { params: { wilayah: string } }) {
  const w = params.wilayah as Wilayah;
  if (!WILAYAH.includes(w)) notFound();
  const daftar = ruangDi(w);

  return (
    <>
      <header className="border-b border-line">
        <div className="shell py-16">
          <nav aria-label="Remah roti" className="meta">
            <Link href="/ruang" className="hover:text-merah-deep">Ruang Seni</Link>
            <span aria-hidden className="mx-2">/</span>
            <span>{labelWilayah[w]}</span>
          </nav>
          <h1 className="mt-6 font-display text-h1">{labelWilayah[w]}</h1>
          <p className="meta mt-5">{daftar.length} ruang tercatat</p>
        </div>
      </header>

      <div className="shell py-12">
        {daftar.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {daftar.map((r) => <KartuRuang key={r.slug} ruang={r} />)}
          </div>
        ) : (
          <p className="rounded-card border border-dashed border-line p-8 text-body text-slate">
            Belum ada ruang seni yang tercatat di wilayah ini.
          </p>
        )}
      </div>
    </>
  );
}
