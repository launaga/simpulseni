import Link from 'next/link';
import { Logo } from './Logo';

const KOLOM = [
  { judul: 'Arsip', tautan: [
    { href: '/seniman', label: 'Direktori seniman' },
    { href: '/karya', label: 'Direktori karya' },
    { href: '/koleksi', label: 'Koleksi tematik' },
    { href: '/cari', label: 'Pencarian' },
  ]},
  { judul: 'Kota', tautan: [
    { href: '/kalender', label: 'Kalender seni' },
    { href: '/ruang', label: 'Ruang seni' },
    { href: '/artikel', label: 'Artikel' },
  ]},
  { judul: 'Ikut serta', tautan: [
    { href: '/kontribusi', label: 'Kontribusi arsip' },
    { href: '/tentang', label: 'Tentang' },
  ]},
];

export function Footer() {
  return (
    <footer className="mt-24 bg-ink text-paper">
      <div className="shell grid gap-12 py-16 md:grid-cols-[1.5fr_repeat(3,1fr)]">
        <div>
          <Logo variant="terang" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-paper/70">
            Arsip digital publik kesenian Jakarta — sekaligus panggung showcase bagi
            seniman yang belum punya ruang sendiri di internet.
          </p>
        </div>

        {KOLOM.map((k) => (
          <div key={k.judul}>
            <h2 className="font-mono text-meta uppercase tracking-[0.12em] text-kuning">{k.judul}</h2>
            <ul className="mt-4 space-y-2">
              {k.tautan.map((t) => (
                <li key={t.href}>
                  <Link href={t.href} className="text-sm text-paper/80 underline-offset-4 hover:text-paper hover:underline">
                    {t.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-paper/15">
        <div className="shell flex flex-col gap-3 py-6 md:flex-row md:items-center md:justify-between">
          <p className="font-mono text-meta uppercase tracking-[0.12em] text-paper/60">
            Konsep spekulatif. Tidak berafiliasi dengan Dewan Kesenian Jakarta.
          </p>
          <p className="font-mono text-meta uppercase tracking-[0.12em] text-paper/40">
            Simpul Seni v0.2
          </p>
        </div>
      </div>
    </footer>
  );
}
