'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { Wilayah } from '@/lib/types';
import { labelWilayah } from '@/lib/data';

/**
 * Peta SVG statis, bukan Mapbox/Google (§8.6): nol biaya berlangganan berulang —
 * pertimbangan nyata untuk klien lembaga publik.
 *
 * Bentuk di bawah adalah diagram wilayah yang disederhanakan, bukan batas
 * administratif akurat. Peta bergeoreferensi masuk fase 2.
 */
const BENTUK: Record<Wilayah, string> = {
  utara:   'M60,40 L340,40 L370,140 L250,150 L150,140 L40,150 Z',
  barat:   'M40,150 L150,140 L140,250 L30,290 Z',
  pusat:   'M150,140 L250,150 L240,250 L140,250 Z',
  timur:   'M250,150 L370,140 L360,330 L240,340 L240,250 Z',
  selatan: 'M30,290 L140,250 L240,250 L240,340 L130,400 Z',
};

export function PetaJakarta({ jumlah }: { jumlah: Record<Wilayah, number> }) {
  const [aktif, setAktif] = useState<Wilayah | null>(null);
  const wilayahList = Object.keys(BENTUK) as Wilayah[];

  return (
    <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
      <svg
        viewBox="0 0 400 420"
        className="h-auto w-full"
        role="img"
        aria-label="Peta wilayah Jakarta dengan jumlah ruang seni per wilayah"
      >
        {wilayahList.map((w) => {
          const disorot = aktif === w;
          const kosong = jumlah[w] === 0;
          return (
            <Link key={w} href={`/ruang/${w}`}>
              <path
                d={BENTUK[w]}
                onMouseEnter={() => setAktif(w)}
                onMouseLeave={() => setAktif(null)}
                onFocus={() => setAktif(w)}
                onBlur={() => setAktif(null)}
                fill={disorot ? '#EB3B39' : kosong ? '#F4F7F7' : '#0198A6'}
                fillOpacity={disorot ? 1 : kosong ? 1 : 0.15 + Math.min(jumlah[w], 10) * 0.07}
                stroke="#001E21"
                strokeWidth={disorot ? 2.5 : 1}
                className="cursor-pointer transition-all duration-200"
                aria-label={`${labelWilayah[w]}: ${jumlah[w]} ruang seni`}
              />
            </Link>
          );
        })}
      </svg>

      <div>
        <ul className="border-t border-line">
          {wilayahList.map((w) => (
            <li key={w}>
              <Link
                href={`/ruang/${w}`}
                onMouseEnter={() => setAktif(w)}
                onMouseLeave={() => setAktif(null)}
                className="flex items-baseline justify-between gap-4 border-b border-line py-4 transition-colors hover:bg-surface"
              >
                <span className="font-display text-h2">{labelWilayah[w]}</span>
                <span className={`font-mono text-meta uppercase tracking-[0.12em] ${jumlah[w] === 0 ? 'text-merah-deep' : 'text-slate'}`}>
                  {jumlah[w]} ruang
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm leading-relaxed text-slate">
          Ketimpangan antar wilayah ditampilkan apa adanya. Pusat dan Selatan padat,
          Timur nyaris kosong — itu temuan, bukan data yang kurang.{' '}
          <Link href="/artikel/peta-ruang-seni-jakarta" className="tautan">Baca telaahnya</Link>.
        </p>
        <p className="meta mt-6">
          Diagram wilayah yang disederhanakan · bukan batas administratif akurat
        </p>
      </div>
    </div>
  );
}
