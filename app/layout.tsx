import type { Metadata } from 'next';
import { IBM_Plex_Mono, Inter, Playfair_Display } from 'next/font/google';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import './globals.css';

/**
 * Font di-self-host lewat next/font (diunduh saat build, disajikan dari origin
 * sendiri). Sebelumnya dipakai <link> ke fonts.googleapis.com — stylesheet
 * pihak ketiga yang render-blocking di <head> membuat hidrasi React menggantung
 * selama request itu belum tuntas, sehingga seluruh interaktivitas halaman
 * bergantung pada ketersediaan host eksternal. Self-host menghapus dependensi
 * itu sekaligus menghilangkan satu round-trip dari jalur LCP.
 */
const display = Playfair_Display({
  subsets: ['latin'], weight: ['500', '600', '700'],
  variable: '--font-display', display: 'swap', fallback: ['Georgia', 'serif'],
});
const sans = Inter({
  subsets: ['latin'], weight: ['400', '500', '600'],
  variable: '--font-sans', display: 'swap', fallback: ['system-ui', 'sans-serif'],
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
