import { acara, artikel, karya, kategori, koleksi, ruang, seniman } from '@/lib/data';
import type { Acara, Karya, Ruang, Seniman, Wilayah } from '@/lib/types';

export const getSeniman = (slug: string) => seniman.find((s) => s.slug === slug);
export const getKarya = (slug: string) => karya.find((w) => w.slug === slug);
export const getAcara = (slug: string) => acara.find((a) => a.slug === slug);
export const getRuang = (slug: string) => ruang.find((r) => r.slug === slug);
export const getArtikel = (slug: string) => artikel.find((p) => p.slug === slug);
export const getKoleksi = (slug: string) => koleksi.find((c) => c.slug === slug);
export const getKategori = (slug: string) => kategori.find((k) => k.slug === slug);

export const karyaOleh = (slugSeniman: string): Karya[] =>
  karya.filter((w) => w.seniman.includes(slugSeniman));

export const senimanDari = (slugs: string[]): Seniman[] =>
  slugs.map(getSeniman).filter((s): s is Seniman => Boolean(s));

export const karyaDari = (slugs: string[]): Karya[] =>
  slugs.map(getKarya).filter((w): w is Karya => Boolean(w));

export const ruangDi = (wilayah: Wilayah): Ruang[] =>
  ruang.filter((r) => r.wilayah === wilayah);

export const jumlahRuangPerWilayah = (): Record<Wilayah, number> =>
  ruang.reduce(
    (acc, r) => ({ ...acc, [r.wilayah]: acc[r.wilayah] + 1 }),
    { pusat: 0, utara: 0, barat: 0, selatan: 0, timur: 0 } as Record<Wilayah, number>,
  );

export const acaraDiRuang = (slugRuang: string): Acara[] =>
  acara.filter((a) => a.ruang.includes(slugRuang));

export const acaraSeniman = (slugSeniman: string): Acara[] =>
  acara.filter((a) => a.pengisiAcara?.includes(slugSeniman));

/** Seniman lain dengan disiplin yang beririsan. */
export const senimanTerkait = (s: Seniman, batas = 4): Seniman[] =>
  seniman
    .filter((x) => x.slug !== s.slug && x.disiplin.some((d) => s.disiplin.includes(d)))
    .slice(0, batas);

export const karyaSerupa = (w: Karya, batas = 4): Karya[] =>
  karya
    .filter((x) => x.slug !== w.slug && (x.kategori === w.kategori || x.tag.some((t) => w.tag.includes(t))))
    .slice(0, batas);

export const koleksiBerisiKarya = (slugKarya: string) =>
  koleksi.filter((c) => c.karya.includes(slugKarya));

export const semuaTag = (): string[] =>
  Array.from(new Set(karya.flatMap((w) => w.tag))).sort();

export const karyaBertag = (tag: string): Karya[] =>
  karya.filter((w) => w.tag.includes(tag));

export const angkaArsip = () => ({
  seniman: seniman.length,
  karya: karya.length,
  acara: acara.length,
  ruang: ruang.length,
});

export const acaraTerurut = (): Acara[] =>
  [...acara].sort((a, b) => b.tahun - a.tahun);
