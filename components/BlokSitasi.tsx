'use client';

import { useState } from 'react';

export function BlokSitasi({ sitasi }: { sitasi: string }) {
  const [disalin, setDisalin] = useState(false);
  return (
    <div className="rounded-card border border-line bg-surface p-5">
      <div className="flex items-center justify-between gap-4">
        <p className="meta text-ink">Sitasi</p>
        <button
          type="button"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(sitasi);
              setDisalin(true);
              setTimeout(() => setDisalin(false), 2500);
            } catch { /* clipboard tidak tersedia */ }
          }}
          className="meta underline underline-offset-4 hover:text-merah-deep"
        >
          {disalin ? 'Tersalin' : 'Salin'}
        </button>
      </div>
      <p className="mt-3 font-mono text-sm leading-relaxed text-ink">{sitasi}</p>
      <span role="status" aria-live="polite" className="sr-only">{disalin ? 'Sitasi disalin' : ''}</span>
    </div>
  );
}
