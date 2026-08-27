'use client';

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';

/**
 * Showcase horizontal §10. Implementasi memakai scroll container native, bukan
 * pinned scroll-jacking: syarat "tidak menjebak keyboard/screen reader" dan
 * "fallback swipe di mobile" tidak bisa ditawar, dan container native
 * memenuhinya secara bawaan (Tab memindai kartu, panah menggulir, swipe jalan).
 * Progress bar + tombol prev/next tetap ada sesuai spesifikasi.
 */
export function ScrollHorizontal({
  children, label, lebarKartu = 'w-[78vw] sm:w-[46vw] lg:w-[30vw]',
}: { children: ReactNode[]; label: string; lebarKartu?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [diAwal, setDiAwal] = useState(true);
  const [diAkhir, setDiAkhir] = useState(false);

  const perbarui = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const maks = el.scrollWidth - el.clientWidth;
    setProgress(maks > 0 ? el.scrollLeft / maks : 0);
    setDiAwal(el.scrollLeft <= 1);
    setDiAkhir(maks > 0 ? el.scrollLeft >= maks - 1 : true);
  }, []);

  useEffect(() => {
    perbarui();
    window.addEventListener('resize', perbarui);
    return () => window.removeEventListener('resize', perbarui);
  }, [perbarui]);

  const geser = (arah: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: arah * el.clientWidth * 0.8, behavior: 'smooth' });
  };

  return (
    <div>
      <div
        ref={ref}
        onScroll={perbarui}
        className="rel-horizontal -mx-5 px-5 md:-mx-8 md:px-8"
        tabIndex={0}
        role="region"
        aria-label={label}
      >
        {children.map((anak, i) => (
          <div key={i} className={lebarKartu}>
            {anak}
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center gap-5">
        <div className="h-px flex-1 bg-line" aria-hidden>
          <div
            className="h-px bg-merah transition-[width] duration-200"
            style={{ width: `${Math.max(progress * 100, 4)}%` }}
          />
        </div>
        <div className="flex gap-2">
          <button
            type="button" onClick={() => geser(-1)} disabled={diAwal}
            className="rounded-card border border-line px-3 py-2 text-ink transition-colors hover:border-ink disabled:opacity-30"
            aria-label={`Geser ${label} ke kiri`}
          >
            ←
          </button>
          <button
            type="button" onClick={() => geser(1)} disabled={diAkhir}
            className="rounded-card border border-line px-3 py-2 text-ink transition-colors hover:border-ink disabled:opacity-30"
            aria-label={`Geser ${label} ke kanan`}
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}
