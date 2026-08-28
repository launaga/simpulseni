'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Logo } from './Logo';
import { cx } from '@/lib/utils';

const NAV = [
  { href: '/seniman', label: 'Seniman' },
  { href: '/karya', label: 'Karya' },
  { href: '/koleksi', label: 'Koleksi' },
  { href: '/kalender', label: 'Kalender' },
  { href: '/ruang', label: 'Ruang Seni' },
  { href: '/artikel', label: 'Artikel' },
];

export function Header() {
  const [menyusut, setMenyusut] = useState(false);
  const [menuTerbuka, setMenuTerbuka] = useState(false);
  const pathname = usePathname();

  // Sticky, menyusut setelah 80px (§10).
  useEffect(() => {
    const onScroll = () => setMenyusut(window.scrollY > 80);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuTerbuka(false); }, [pathname]);

  return (
    <header
      className={cx(
        'sticky top-0 z-40 border-b border-line bg-ink/85 backdrop-blur-md transition-[padding] duration-300',
        menyusut ? 'py-2' : 'py-4',
      )}
    >
      <div className="shell flex items-center justify-between gap-6">
        <Link href="/" aria-label="Simpul Seni — beranda">
          <Logo />
        </Link>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-6 lg:flex">
          {NAV.map((n) => {
            const aktif = pathname === n.href || pathname.startsWith(`${n.href}/`);
            return (
              <Link
                key={n.href} href={n.href}
                aria-current={aktif ? 'page' : undefined}
                className={cx(
                  'relative font-mono text-meta uppercase tracking-[0.12em] transition-colors',
                  aktif ? 'text-merah-terang' : 'text-fg hover:text-merah-terang',
                )}
              >
                {/* Halaman aktif ditandai simpul, bukan garis bawah. */}
                {aktif && (
                  <span
                    aria-hidden
                    className="absolute -left-3 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-merah"
                  />
                )}
                {n.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/cari" className="tombol-garis hidden sm:inline-flex">
            Cari
          </Link>
          <button
            type="button"
            onClick={() => setMenuTerbuka((v) => !v)}
            aria-expanded={menuTerbuka}
            aria-controls="menu-mobile"
            className="rounded-kontrol border border-fg px-3 py-2 font-mono text-meta uppercase tracking-[0.12em] transition-colors hover:border-merah hover:text-merah-terang lg:hidden"
          >
            {menuTerbuka ? 'Tutup' : 'Menu'}
          </button>
        </div>
      </div>

      {menuTerbuka && (
        <nav id="menu-mobile" aria-label="Navigasi mobile" className="shell mt-4 lg:hidden">
          <ul className="rule grid gap-1 pt-4">
            {[...NAV, { href: '/cari', label: 'Cari' }, { href: '/kontribusi', label: 'Kontribusi Arsip' }].map((n) => (
              <li key={n.href} className="border-b border-line last:border-0">
                <Link href={n.href} className="block py-3 font-display text-2xl tracking-[-0.02em] transition-colors hover:text-merah-terang">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
