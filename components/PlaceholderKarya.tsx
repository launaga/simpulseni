import { hash, nomorInventaris } from '@/lib/utils';

/**
 * Komponen kunci (Bagian B). Gradien deterministik dari hash judul, dua warna
 * dari palet brand, grain halus, nomor inventaris mono, rasio 4:5.
 * Muncul untuk setiap karya berstatus dokumentasi `belum_tersedia` —
 * ini fitur produknya, bukan kekurangan.
 */
const PALET = ['#EB3B39', '#0198A6', '#FFBC00', '#001E21'];

export function PlaceholderKarya({
  judul, className = '', ukuran = 'md',
}: { judul: string; className?: string; ukuran?: 'sm' | 'md' | 'lg' }) {
  const h = hash(judul);
  const a = PALET[h % PALET.length];
  // >>> bukan >>: h dapat melebihi 2^31, dan geser bertanda menghasilkan indeks negatif.
  const b = PALET[(h >>> 3) % PALET.length];
  const warnaB = b === a ? PALET[(h % PALET.length + 1) % PALET.length] : b;
  const sudut = (h % 8) * 45;

  const skala = {
    sm: { label: 'text-[0.5rem]', pad: 'p-2.5' },
    md: { label: 'text-[0.625rem]', pad: 'p-4' },
    lg: { label: 'text-[0.6875rem]', pad: 'p-6' },
  }[ukuran];

  return (
    <div
      className={`relative aspect-[4/5] w-full overflow-hidden bg-surface ${className}`}
      role="img"
      aria-label={`Dokumentasi karya "${judul}" belum tersedia`}
    >
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ background: `linear-gradient(${sudut}deg, ${a} 0%, ${warnaB} 100%)` }}
      />
      {/* Grain: satu tekstur PNG 64px yang diulang. Sebelumnya feTurbulence per
          kartu — 17 filter SVG dalam satu direktori membuat rasterisasi berat,
          terasa persis di ponsel mid-range yang jadi target performa PRD. */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-30 mix-blend-soft-light"
        style={{ backgroundImage: 'url(/brand/grain.png)', backgroundRepeat: 'repeat' }}
      />
      <div aria-hidden className="absolute inset-0 bg-ink/35" />
      <div aria-hidden className={`relative flex h-full flex-col justify-between ${skala.pad}`}>
        <span className={`font-mono ${skala.label} uppercase tracking-[0.14em] text-paper/85`}>
          {nomorInventaris(judul)}
        </span>
        <span className={`font-mono ${skala.label} uppercase leading-relaxed tracking-[0.14em] text-paper`}>
          Dokumentasi
          <br />
          belum tersedia
        </span>
      </div>
    </div>
  );
}
