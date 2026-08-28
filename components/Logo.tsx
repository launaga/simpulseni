'use client';

import Image from 'next/image';
import { useState } from 'react';

/**
 * Slot logo resmi. Letakkan aset final di path berikut — komponen ini tidak
 * perlu diubah:
 *
 *   public/brand/logo.svg        lockup penuh
 *   public/brand/logo-terang.svg lockup untuk latar terang
 *   public/brand/logo-mark.svg   mark saja, untuk favicon & OG
 *
 * Selama berkasnya belum ada — atau gagal dimuat — lockup tipografis di bawah
 * yang tampil: mark dua cincin bertaut (simpul) + wordmark dua warna.
 *
 * Subtitle "Dewan Kesenian Jakarta" dihapus pada redesign. Footer dan README
 * menyatakan situs ini tidak berafiliasi dengan DKJ, sementara lockup-nya
 * memasang nama lembaga itu tepat di bawah wordmark — dua klaim yang saling
 * membantah, dan yang di header adalah yang dilihat lebih dulu.
 */
export function Logo({ variant = 'gelap' }: { variant?: 'gelap' | 'terang' }) {
  const [gagal, setGagal] = useState(false);
  const src = variant === 'terang' ? '/brand/logo-terang.svg' : '/brand/logo.svg';

  if (!gagal) {
    return (
      <Image
        src={src}
        alt="Simpul Seni"
        width={132}
        height={44}
        priority
        onError={() => setGagal(true)}
        className="h-10 w-auto"
      />
    );
  }

  // Di band terang (kuning), wordmark memakai ink; di tempat lain memakai fg.
  const utama = variant === 'terang' ? 'text-ink' : 'text-fg';

  return (
    <span className="inline-flex items-center gap-2.5 leading-none">
      {/* Mark: dua cincin bertaut — simpul paling sederhana yang bisa digambar. */}
      <svg aria-hidden width="30" height="20" viewBox="0 0 30 20" fill="none" className="shrink-0">
        <circle cx="11" cy="10" r="7.5" stroke="#EB3B39" strokeWidth="2.5" />
        <circle cx="19" cy="10" r="7.5" stroke="#0198A6" strokeWidth="2.5" />
      </svg>
      <span className={`font-display text-[1.375rem] font-semibold tracking-[-0.03em] ${utama}`}>
        Simpul<span className="text-merah">Seni</span>
      </span>
    </span>
  );
}
