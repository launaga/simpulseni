import type { Metadata } from 'next';
import { PetaJakarta } from '@/components/PetaJakarta';
import { KartuRuang } from '@/components/Kartu';
import { ruang } from '@/lib/data';
import { jumlahRuangPerWilayah } from '@/lib/queries';

export const metadata: Metadata = {
  title: 'Ruang Seni',
  description: 'Museum, galeri, ruang alternatif, dan gedung pertunjukan di lima wilayah Jakarta.',
};

export default function HubRuang() {
  const jumlah = jumlahRuangPerWilayah();
  return (
    <>
      <header className="border-b border-line">
        <div className="shell py-16">
          <p className="meta">Geografi</p>
          <h1 className="mt-4 font-display text-h1">Ruang seni Jakarta</h1>
          <p className="mt-5 max-w-prose text-body text-slate">
            Lima wilayah kota administrasi. Kabupaten Kepulauan Seribu dikeluarkan
            karena aktivitas seninya minim dan akan menjadi halaman kosong.
          </p>
        </div>
      </header>

      <section className="shell py-16" aria-label="Peta wilayah">
        <PetaJakarta jumlah={jumlah} />
      </section>

      <section className="border-t border-line bg-surface py-16" aria-labelledby="semua-ruang">
        <div className="shell">
          <h2 id="semua-ruang" className="font-display text-h1">Semua ruang</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ruang.map((r) => <KartuRuang key={r.slug} ruang={r} />)}
          </div>
        </div>
      </section>
    </>
  );
}
