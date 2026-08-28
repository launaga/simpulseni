/**
 * Lapisan latar hero: jaring simpul.
 *
 * Menggantikan dua radial-gradient teal/merah yang sebelumnya dipakai sebagai
 * "atmosfer" — efek yang bisa ditempel di situs mana pun dan tidak mengatakan
 * apa-apa tentang arsip ini. Nama brandnya sudah membawa gambarnya sendiri:
 * simpul, titik yang terikat pada titik lain. Yang digambar di sini adalah
 * strukturnya — seniman, karya, peristiwa, ruang sebagai node yang bertaut.
 *
 * Seluruh posisi dihitung dari PRNG bersemai tetap, jadi keluarannya identik di
 * server dan klien (tidak ada mismatch hidrasi) dan identik antar build.
 * Statis: tidak ada animasi, tidak ada JavaScript di klien.
 */

type Node = { x: number; y: number; r: number; ikat: boolean };

const LEBAR = 1440;
const TINGGI = 900;

/** Mulberry32 — kecil, deterministik, cukup untuk sebaran titik. */
function prng(semai: number) {
  let a = semai;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function bangunJaring() {
  const acak = prng(0x51_4d_50_4c); // "SMPL"
  const nodes: Node[] = [];

  /**
   * Sebaran Poisson sederhana: tolak titik yang terlalu rapat, supaya jaring
   * terbaca sebagai struktur dan bukan sebagai noise.
   */
  let percobaan = 0;
  while (nodes.length < 38 && percobaan < 2000) {
    percobaan += 1;
    const x = acak() * LEBAR;
    const y = acak() * TINGGI;
    if (nodes.some((n) => (n.x - x) ** 2 + (n.y - y) ** 2 < 150 ** 2)) continue;
    nodes.push({ x, y, r: 1.5 + acak() * 2.5, ikat: acak() < 0.16 });
  }

  // Tiap node ditaut ke tetangga terdekatnya — benang, bukan garis acak.
  const benang: Array<[Node, Node]> = [];
  nodes.forEach((n, i) => {
    const tetangga = nodes
      .map((m, j) => ({ m, j, d: (n.x - m.x) ** 2 + (n.y - m.y) ** 2 }))
      .filter((t) => t.j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 2);
    tetangga.forEach((t) => {
      if (t.j > i) benang.push([n, t.m]);
    });
  });

  return { nodes, benang };
}

const { nodes, benang } = bangunJaring();

export function JaringSimpul({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      className={className}
      viewBox={`0 0 ${LEBAR} ${TINGGI}`}
      preserveAspectRatio="xMidYMid slice"
    >
      <g stroke="#123A3F" strokeWidth="1">
        {benang.map(([a, b], i) => (
          <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />
        ))}
      </g>
      <g>
        {nodes.map((n, i) => (
          <circle
            key={i}
            cx={n.x}
            cy={n.y}
            r={n.r}
            fill={n.ikat ? '#EB3B39' : '#0198A6'}
            opacity={n.ikat ? 0.9 : 0.5}
          />
        ))}
      </g>
    </svg>
  );
}
