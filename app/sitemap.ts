import type { MetadataRoute } from 'next';
import { acara, artikel, karya, kategori, koleksi, ruang, seniman } from '@/lib/data';
import { semuaTag } from '@/lib/queries';

const BASE = 'https://simpulseni.example';

export default function sitemap(): MetadataRoute.Sitemap {
  const statis = ['', '/seniman', '/karya', '/koleksi', '/kalender', '/ruang', '/artikel', '/kontribusi', '/tentang'];
  const rute = [
    ...statis,
    ...seniman.map((s) => `/seniman/${s.slug}`),
    ...karya.map((w) => `/karya/${w.slug}`),
    ...kategori.map((k) => `/kategori/${k.slug}`),
    ...koleksi.map((c) => `/koleksi/${c.slug}`),
    ...acara.map((a) => `/kalender/${a.slug}`),
    ...ruang.map((r) => `/ruang/${r.wilayah}/${r.slug}`),
    ...artikel.map((p) => `/artikel/${p.slug}`),
    ...semuaTag().map((t) => `/tag/${t}`),
  ];
  return rute.map((r) => ({ url: `${BASE}${r}`, lastModified: new Date() }));
}
