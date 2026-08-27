import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { KartuKarya } from '@/components/Kartu';
import { karyaBertag, semuaTag } from '@/lib/queries';

export function generateStaticParams() {
  return semuaTag().map((tag) => ({ tag }));
}

export function generateMetadata({ params }: { params: { tag: string } }): Metadata {
  return {
    title: `Tag: ${params.tag}`,
    description: `Karya bertag ${params.tag} dalam arsip Simpul Seni.`,
    alternates: { canonical: `/tag/${params.tag}` },
  };
}

export default function HalamanTag({ params }: { params: { tag: string } }) {
  const hasil = karyaBertag(params.tag);
  if (hasil.length === 0) notFound();

  return (
    <>
      <header className="border-b border-line">
        <div className="shell py-16">
          <p className="meta">Tag</p>
          <h1 className="mt-4 font-display text-h1">#{params.tag}</h1>
          <p className="mt-5 meta">{hasil.length} karya</p>
        </div>
      </header>
      <div className="shell py-12">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {hasil.map((w) => <KartuKarya key={w.slug} karya={w} ukuran="sm" />)}
        </div>
        <p className="mt-10">
          <Link href="/karya" className="tautan">Kembali ke direktori karya</Link>
        </p>
      </div>
    </>
  );
}
