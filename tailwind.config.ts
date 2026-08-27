import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Palet brand Simpul Seni
        ink: '#001E21',      // teks utama & latar gelap
        paper: '#FFFFFF',    // latar utama
        merah: '#EB3B39',    // aksen utama (wordmark)
        teal: '#0198A6',     // aksen sekunder (subtitle DKJ)
        kuning: '#FFBC00',   // aksen tersier, hemat

        // Turunan aksesibel — dipakai untuk teks & tautan (kontras AA di atas paper)
        'merah-deep': '#B62825',
        'teal-deep': '#016A74',

        // Netral turunan dari ink
        slate: '#4A6265',    // teks sekunder
        line: '#D6DFE0',     // pembatas
        surface: '#F4F7F7',  // permukaan sekunder
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      borderRadius: { card: '4px' },
      maxWidth: { shell: '1440px', prose: '68ch' },
      fontSize: {
        display: ['clamp(2.75rem, 6vw, 5.5rem)', { lineHeight: '0.95', letterSpacing: '-0.02em' }],
        h1: ['clamp(2rem, 4vw, 3.25rem)', { lineHeight: '1.05', letterSpacing: '-0.015em' }],
        h2: ['clamp(1.5rem, 2.5vw, 2.25rem)', { lineHeight: '1.15' }],
        body: ['1.0625rem', { lineHeight: '1.7' }],
        meta: ['0.75rem', { lineHeight: '1.4', letterSpacing: '0.12em' }],
      },
    },
  },
  plugins: [],
};
export default config;
