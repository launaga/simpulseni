import { hash, nomorInventaris } from '@/lib/utils';

/**
 * Komponen kunci (Bagian B): slot untuk karya yang dokumentasinya belum ada.
 * Ini fitur produknya, bukan kekurangan — arsip yang jujur menandai lubangnya.
 *
 * Sebelumnya berupa gradien dua warna dari palet brand. Di seluruh direktori,
 * itu berarti belasan gradien berwarna-warni yang saling berebut perhatian dan
 * tidak mengatakan apa pun tentang karyanya. Sekarang tiap slot menggambar satu
 * figur simpul — node dan benang yang posisinya diturunkan dari hash judul,
 * jadi setiap karya punya tanda tangan visual yang tetap dan bisa dikenali
 * lagi, sementara seluruh direktori tetap terbaca sebagai satu keluarga.
 */
const AKSEN = ['#EB3B39', '#0198A6', '#FFBC00'];

export function PlaceholderKarya({
  judul, className = '', ukuran = 'md',
}: { judul: string; className?: string; ukuran?: 'sm' | 'md' | 'lg' }) {
  const h = hash(judul);
  const aksen = AKSEN[h % AKSEN.length];

  /**
   * Enam node pada grid 4×5 yang digeser deterministik. Grid menjaga seluruh
   * figur tetap seimbang; pergeseran membuat tiap karya berbeda.
   */
  const jumlah = 5 + (h % 3);
  const node = Array.from({ length: jumlah }, (_, i) => {
    const g = (h >>> (i * 3)) || h + i;
    return {
      x: 10 + ((g % 5) * 15),
      y: 14 + (((g >>> 4) % 6) * 14),
      r: 2 + ((g >>> 8) % 3),
      ikat: i === (h % jumlah),
    };
  });

  const skala = {
    sm: { label: 'text-[0.5rem]', pad: 'p-2.5' },
    md: { label: 'text-[0.625rem]', pad: 'p-4' },
    lg: { label: 'text-[0.6875rem]', pad: 'p-6' },
  }[ukuran];

  return (
    <div
      className={`relative aspect-[4/5] w-full overflow-hidden bg-ink ${className}`}
      role="img"
      aria-label={`Dokumentasi karya "${judul}" belum tersedia`}
    >
      <svg aria-hidden className="absolute inset-0 h-full w-full" viewBox="0 0 80 100">
        <g stroke="#123A3F" strokeWidth="0.5">
          {node.slice(1).map((n, i) => (
            <line key={i} x1={node[i].x} y1={node[i].y} x2={n.x} y2={n.y} />
          ))}
        </g>
        {node.map((n, i) => (
          <circle key={i} cx={n.x} cy={n.y} r={n.r} fill={n.ikat ? aksen : '#2A5A5F'} />
        ))}
      </svg>

      {/* Grain: satu tekstur PNG 64px yang diulang — bukan filter SVG per kartu,
          yang dulu membuat rasterisasi berat di ponsel mid-range. */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-25"
        style={{ backgroundImage: 'url(/brand/grain.png)', backgroundRepeat: 'repeat' }}
      />

      <div aria-hidden className={`relative flex h-full flex-col justify-between ${skala.pad}`}>
        <span className={`font-mono ${skala.label} uppercase tracking-[0.14em] text-fg2`}>
          {nomorInventaris(judul)}
        </span>
        <span className={`font-mono ${skala.label} uppercase leading-relaxed tracking-[0.14em] text-fg2`}>
          Dokumentasi
          <br />
          belum tersedia
        </span>
      </div>
    </div>
  );
}
