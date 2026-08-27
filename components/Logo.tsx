'use client';

import Image from 'next/image';
import { useState } from 'react';

/**
 * Slot logo resmi. Letakkan aset final di path berikut — komponen ini tidak
 * perlu diubah:
 *
 *   public/brand/logo.svg        lockup penuh (wordmark merah + subtitle teal)
 *   public/brand/logo-terang.svg lockup untuk latar gelap (footer)
 *   public/brand/logo-mark.svg   mark saja, untuk favicon & OG
 *
 * Selama berkasnya belum ada — atau gagal dimuat — wordmark tipografis di
 * bawah yang tampil, memakai warna brand yang sama.
 */
export function Logo({ variant = 'gelap' }: { variant?: 'gelap' | 'terang' }) {
  const [gagal, setGagal] = useState(false);
  const src = variant === 'terang' ? '/brand/logo-terang.svg' : '/brand/logo.svg';

  if (!gagal) {
    return (
      <Image
        src={src}
        alt="Simpul Seni — Dewan Kesenian Jakarta"
        width={132}
        height={44}
        priority
        onError={() => setGagal(true)}
        className="h-11 w-auto"
      />
    );
  }

  const wordmark = variant === 'terang' ? 'text-paper' : 'text-merah';
  const sub = variant === 'terang' ? 'text-paper/70' : 'text-teal-deep';
  return (
    <span className="inline-flex flex-col leading-none">
      <span className={`font-display text-[1.375rem] font-semibold tracking-tight ${wordmark}`}>
        Simpul Seni
      </span>
      <span className={`mt-1 font-mono text-[0.5625rem] uppercase tracking-[0.18em] ${sub}`}>
        Dewan Kesenian Jakarta
      </span>
    </span>
  );
}
