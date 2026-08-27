import { acara, artikel, karya, koleksi, ruang, seniman } from '@/lib/data';
import { jarakEdit, normalisasi } from '@/lib/utils';

export type TipeEntitas = 'seniman' | 'karya' | 'acara' | 'ruang' | 'artikel' | 'koleksi';

export interface HasilCari {
  tipe: TipeEntitas;
  judul: string;
  href: string;
  keterangan?: string;
  skor: number;
}

interface Entri { tipe: TipeEntitas; judul: string; href: string; keterangan?: string; teks: string[] }

/** Indeks §9: judul karya, nama & alias seniman, nama anggota kolektif, deskripsi, tag, nama acara, nama ruang. */
function bangunIndeks(): Entri[] {
  const entri: Entri[] = [];

  for (const s of seniman) {
    entri.push({
      tipe: 'seniman', judul: s.nama, href: `/seniman/${s.slug}`,
      keterangan: s.disiplin.join(', '),
      teks: [s.nama, ...(s.namaAlias ?? []), ...(s.anggota?.map((a) => a.nama) ?? []),
             ...s.disiplin, s.bioSingkat ?? '', s.kotaBasis ?? ''],
    });
  }
  for (const w of karya) {
    entri.push({
      tipe: 'karya', judul: w.judul, href: `/karya/${w.slug}`,
      keterangan: [w.medium, w.tahun].filter(Boolean).join(' · ') || undefined,
      teks: [w.judul, w.deskripsi ?? '', w.medium ?? '', ...w.tag, ...w.seniman],
    });
  }
  for (const a of acara) {
    entri.push({
      tipe: 'acara', judul: a.nama, href: `/kalender/${a.slug}`,
      keterangan: String(a.tahun),
      teks: [a.nama, a.tema ?? '', a.deskripsi ?? '', a.penyelenggara ?? ''],
    });
  }
  for (const r of ruang) {
    entri.push({
      tipe: 'ruang', judul: r.nama, href: `/ruang/${r.wilayah}/${r.slug}`,
      keterangan: r.alamat ?? r.kecamatan,
      teks: [r.nama, r.alamat ?? '', r.kecamatan ?? '', r.deskripsi ?? ''],
    });
  }
  for (const p of artikel) {
    entri.push({
      tipe: 'artikel', judul: p.judul, href: `/artikel/${p.slug}`,
      keterangan: `${p.waktuBaca} menit baca`,
      teks: [p.judul, p.ringkasan],
    });
  }
  for (const c of koleksi) {
    entri.push({
      tipe: 'koleksi', judul: c.judul, href: `/koleksi/${c.slug}`,
      keterangan: `Kurator: ${c.kurator}`,
      teks: [c.judul, c.pengantarKuratorial],
    });
  }
  return entri;
}

const indeks = bangunIndeks();

/** Cocokkan kata kueri: awalan → skor tinggi, substring → sedang, typo (jarak ≤2) → rendah. */
function skorKata(kata: string, kataTeks: string[]): number {
  let terbaik = 0;
  for (const t of kataTeks) {
    if (t === kata) terbaik = Math.max(terbaik, 10);
    else if (t.startsWith(kata)) terbaik = Math.max(terbaik, 7);
    else if (kata.length >= 3 && t.includes(kata)) terbaik = Math.max(terbaik, 4);
    else if (kata.length >= 4 && jarakEdit(kata, t) <= 2) terbaik = Math.max(terbaik, 2);
  }
  return terbaik;
}

export function cari(kueri: string): HasilCari[] {
  const kata = normalisasi(kueri).split(/\s+/).filter(Boolean);
  if (kata.length === 0) return [];

  const hasil: HasilCari[] = [];
  for (const e of indeks) {
    const kataTeks = normalisasi(e.teks.join(' ')).split(/[^a-z0-9]+/).filter(Boolean);
    const kataJudul = normalisasi(e.judul).split(/[^a-z0-9]+/).filter(Boolean);

    let skor = 0;
    let semuaCocok = true;
    for (const k of kata) {
      const s = Math.max(skorKata(k, kataTeks), skorKata(k, kataJudul) * 1.5);
      if (s === 0) { semuaCocok = false; break; }
      skor += s;
    }
    if (semuaCocok) hasil.push({ tipe: e.tipe, judul: e.judul, href: e.href, keterangan: e.keterangan, skor });
  }
  return hasil.sort((a, b) => b.skor - a.skor || a.judul.localeCompare(b.judul));
}

export const urutanTipe: TipeEntitas[] = ['seniman', 'karya', 'acara', 'ruang', 'koleksi', 'artikel'];

export const labelTipe: Record<TipeEntitas, string> = {
  seniman: 'Seniman', karya: 'Karya', acara: 'Acara',
  ruang: 'Ruang seni', koleksi: 'Koleksi tematik', artikel: 'Artikel',
};

export function kelompokkan(hasil: HasilCari[]): Array<[TipeEntitas, HasilCari[]]> {
  return urutanTipe
    .map((t) => [t, hasil.filter((h) => h.tipe === t)] as [TipeEntitas, HasilCari[]])
    .filter(([, v]) => v.length > 0);
}
