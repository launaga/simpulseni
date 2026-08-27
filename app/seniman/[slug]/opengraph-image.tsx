import { ImageResponse } from 'next/og';
import { getSeniman } from '@/lib/queries';
import { seniman as semuaSeniman } from '@/lib/data';

export const alt = 'Kartu profil seniman — Simpul Seni';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return semuaSeniman.map((s) => ({ slug: s.slug }));
}

/** Wajib §8.2: nama + disiplin + tekstur brand. */
export default function OG({ params }: { params: { slug: string } }) {
  const s = getSeniman(params.slug);
  const nama = s?.nama ?? 'Simpul Seni';
  const disiplin = s?.disiplin.join(' · ') ?? 'Arsip kesenian Jakarta';

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%', height: '100%', display: 'flex', flexDirection: 'column',
          justifyContent: 'space-between', padding: 72, backgroundColor: '#001E21',
          color: '#FFFFFF', fontFamily: 'sans-serif',
        }}
      >
        {/* Satori tidak mendukung radial-gradient — tekstur brand disusun dari lapisan linear. */}
        <div
          style={{
            position: 'absolute', top: 0, right: 0, width: 760, height: 420,
            background: 'linear-gradient(215deg, rgba(255,188,0,0.42), rgba(255,188,0,0))',
          }}
        />
        <div
          style={{
            position: 'absolute', bottom: 0, left: 0, width: 700, height: 400,
            background: 'linear-gradient(35deg, rgba(235,59,57,0.5), rgba(235,59,57,0))',
          }}
        />
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ width: 14, height: 14, backgroundColor: '#EB3B39' }} />
          <span style={{ fontSize: 22, letterSpacing: 6, textTransform: 'uppercase', color: '#0198A6' }}>
            Simpul Seni · Dewan Kesenian Jakarta
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: nama.length > 22 ? 78 : 104, lineHeight: 1, fontWeight: 700 }}>
            {nama}
          </span>
          <span style={{ marginTop: 28, fontSize: 30, color: 'rgba(255,255,255,0.75)' }}>
            {disiplin}
          </span>
        </div>

        <span style={{ fontSize: 20, letterSpacing: 4, textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)' }}>
          Konsep spekulatif — tidak berafiliasi dengan DKJ
        </span>
      </div>
    ),
    size,
  );
}
