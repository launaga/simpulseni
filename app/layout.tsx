import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, IBM_Plex_Mono, Newsreader } from 'next/font/google';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import './globals.css';

/**
 * Font di-self-host lewat next/font (diunduh saat build, disajikan dari origin
 * sendiri) — menghapus dependensi render-blocking ke host eksternal di jalur LCP.
 *
 * Pasangannya diganti pada redesign: Playfair Display + Inter adalah kombinasi
 * paling default yang ada dan membuat halaman terbaca generik. Bricolage
 * Grotesque punya lebar dan kontras yang khas pada ukuran besar — di situs yang
 * belum punya satu pun foto karya, tipografi harus jadi gambarnya. Newsreader
 * memegang teks panjang: serif layar yang nyaman dibaca di latar gelap.
 */
const display = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-display', display: 'swap', fallback: ['Georgia', 'serif'],
});
const sans = Newsreader({
  subsets: ['latin'],
  variable: '--font-sans', display: 'swap', fallback: ['Georgia', 'serif'],
});
const mono = IBM_Plex_Mono({
  subsets: ['latin'], weight: ['400', '500'],
  variable: '--font-mono', display: 'swap', fallback: ['ui-monospace', 'monospace'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://simpulseni.example'),
  title: {
    default: 'Simpul Seni — Arsip & Panggung Digital Kesenian Jakarta',
    template: '%s — Simpul Seni',
  },
  description:
    'Arsip digital publik yang mendokumentasikan karya, seniman, peristiwa, dan ruang seni di Jakarta — sekaligus panggung showcase bagi seniman. Konsep spekulatif, tidak berafiliasi dengan Dewan Kesenian Jakarta.',
  openGraph: { type: 'website', locale: 'id_ID', siteName: 'Simpul Seni' },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: '#001214' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <a href="#konten" className="lompat-konten">Lompat ke konten</a>
        <Header />
        <main id="konten">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
