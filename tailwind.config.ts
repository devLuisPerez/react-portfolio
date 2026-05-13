import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        // Bound to CSS variables in globals.css so light/dark just works.
        bg: 'var(--bg)',
        fg: 'var(--fg)',
        muted: 'var(--muted)',
        line: 'var(--line)',
        'line-soft': 'var(--line-soft)',
      },
      fontFamily: {
        mono: [
          'JetBrains Mono',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'monospace',
        ],
      },
      fontSize: {
        '2xs': ['10px', { lineHeight: '1.4' }],
      },
      letterSpacing: {
        tightest: '-0.04em',
        tight: '-0.01em',
        widest: '0.16em',
      },
      keyframes: {
        'pf-blink': {
          '50%': { opacity: '0' },
        },
        'pf-dot-pulse': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.35' },
        },
        'pf-marquee': {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'pf-blink': 'pf-blink 1s steps(2) infinite',
        'pf-dot-pulse': 'pf-dot-pulse 2.4s ease-in-out infinite',
        'pf-marquee': 'pf-marquee 32s linear infinite',
      },
      maxWidth: {
        prose: '64ch',
        prosem: '56ch',
      },
    },
  },
  plugins: [],
};

export default config;
