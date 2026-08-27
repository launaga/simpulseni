export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

/** Hash deterministik (FNV-1a) — dasar placeholder karya. */
export function hash(input: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** Nomor inventaris deterministik, mis. SS-4F2A-07. */
export function nomorInventaris(seed: string): string {
  const h = hash(seed);
  const blok = h.toString(16).toUpperCase().padStart(8, '0').slice(0, 4);
  const urut = String(h % 97).padStart(2, '0');
  return `SS-${blok}-${urut}`;
}

const BULAN = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

export function formatTanggal(iso: string): string {
  const d = new Date(iso);
  return `${d.getUTCDate()} ${BULAN[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

export function namaBulan(index: number): string {
  return BULAN[index];
}

export function rentangTanggal(mulai: string | null, selesai: string | null, tahun: number): string {
  if (!mulai) return String(tahun);
  if (!selesai) return formatTanggal(mulai);
  const a = new Date(mulai);
  const b = new Date(selesai);
  if (a.getUTCFullYear() === b.getUTCFullYear() && a.getUTCMonth() === b.getUTCMonth()) {
    return `${a.getUTCDate()}–${b.getUTCDate()} ${BULAN[b.getUTCMonth()]} ${b.getUTCFullYear()}`;
  }
  return `${formatTanggal(mulai)} – ${formatTanggal(selesai)}`;
}

export function tahunTampil(tahun: number | null, perkiraan?: boolean): string {
  if (tahun === null) return 'Tahun belum tercatat';
  return perkiraan ? `c. ${tahun}` : String(tahun);
}

/** Normalisasi untuk pencarian: lipat kasus & buang diakritik. */
export function normalisasi(s: string): string {
  return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

/** Jarak Levenshtein terbatas — dasar toleransi typo pencarian. */
export function jarakEdit(a: string, b: string, batas = 2): number {
  if (Math.abs(a.length - b.length) > batas) return batas + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(
        prev[j] + 1,
        cur[j - 1] + 1,
        prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    }
    prev = cur;
  }
  return prev[b.length];
}
