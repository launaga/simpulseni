import type { Config } from 'tailwindcss';

/**
 * Arah visual "Simpul" — gelap lebih dulu.
 *
 * Palet brand (merah/teal/kuning/ink) tidak diganti; yang berubah adalah
 * perannya. Sebelumnya ink hanya dipakai untuk teks di atas putih dan tiga
 * warna brand hanya muncul sebagai hover 12px. Sekarang ink adalah tanah
 * halaman, merah naik jadi warna struktural, dan turunan terang dipakai untuk
 * teks agar tetap lolos kontras AA di atas latar gelap.
 */
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Warna brand — nilai aslinya tetap.
        merah: '#EB3B39',
        teal: '#0198A6',
        kuning: '#FFBC00',
        paper: '#FFFFFF',

        // Tanah & permukaan.
        ink: '#001214',      // tanah halaman, paling gelap
        panel: '#05262A',    // permukaan kartu, satu tingkat naik
        panel2: '#031E22',   // band sekunder, satu tingkat di antara

        // Teks di atas gelap.
        fg: '#EAF4F4',       // teks utama
        fg2: '#8CACAE',      // teks sekunder — 7:1 di atas ink
        line: '#123A3F',     // pembatas

        /**
         * Turunan terang untuk teks & tautan. Menggantikan pasangan
         * merah-deep/teal-deep yang dulu dipakai di atas putih: di atas ink,
         * warna brand aslinya terlalu gelap untuk teks kecil.
         */
        'merah-terang': '#FF6A62',
        'teal-terang': '#2FC3D2',
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      // Sudut tajam: arsip, bukan aplikasi. Radius hanya tersisa untuk kontrol.
      borderRadius: { card: '0px', kontrol: '2px' },
      maxWidth: { shell: '1440px', prose: '68ch' },
      fontSize: {
        display: ['clamp(3rem, 9vw, 8rem)', { lineHeight: '0.88', letterSpacing: '-0.035em' }],
        h1: ['clamp(2rem, 4.5vw, 3.75rem)', { lineHeight: '0.98', letterSpacing: '-0.025em' }],
        h2: ['clamp(1.5rem, 2.5vw, 2.25rem)', { lineHeight: '1.1', letterSpacing: '-0.015em' }],
        body: ['1.0625rem', { lineHeight: '1.7' }],
        meta: ['0.75rem', { lineHeight: '1.4', letterSpacing: '0.12em' }],
      },
    },
  },
  plugins: [],
};
export default config;
