'use client';

import { useState } from 'react';

/** Bagikan + salin tautan — halaman seniman memang dibuat untuk dikirim. */
export function TombolBagikan({ judul, path }: { judul: string; path: string }) {
  const [pesan, setPesan] = useState('');

  const bagikan = async () => {
    const url = `${window.location.origin}${path}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: `${judul} — Simpul Seni`, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setPesan('Tautan disalin');
    } catch {
      setPesan('Gagal menyalin tautan');
    }
    setTimeout(() => setPesan(''), 2500);
  };

  return (
    <div className="flex items-center gap-4">
      <button type="button" onClick={bagikan} className="tombol">Bagikan halaman</button>
      <span role="status" aria-live="polite" className="meta text-teal-terang">{pesan}</span>
    </div>
  );
}
