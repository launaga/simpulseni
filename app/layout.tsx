import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import './globals.css';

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
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap"
        />
      </head>
      <body>
        <a href="#konten" className="lompat-konten">Lompat ke konten</a>
        <Header />
        <main id="konten">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
