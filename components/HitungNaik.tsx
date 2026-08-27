'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

/** Angka arsip: hitung naik sekali saat masuk viewport. */
export function HitungNaik({ nilai, durasi = 1200 }: { nilai: number; durasi?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const terlihat = useInView(ref, { once: true, margin: '-20% 0px' });
  const kurangGerak = useReducedMotion();
  const [tampil, setTampil] = useState(0);

  useEffect(() => {
    if (!terlihat) return;
    if (kurangGerak) { setTampil(nilai); return; }
    let raf = 0;
    const mulai = performance.now();
    const langkah = (t: number) => {
      const p = Math.min((t - mulai) / durasi, 1);
      setTampil(Math.round((1 - Math.pow(1 - p, 3)) * nilai));
      if (p < 1) raf = requestAnimationFrame(langkah);
    };
    raf = requestAnimationFrame(langkah);
    return () => cancelAnimationFrame(raf);
  }, [terlihat, nilai, durasi, kurangGerak]);

  return <span ref={ref}>{tampil}</span>;
}
