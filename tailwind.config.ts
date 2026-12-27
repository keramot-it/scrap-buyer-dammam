import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          green: '#0B3D32',
          'green-mid': '#14604B',
          'green-dark': '#072821',
          charcoal: '#101C19',
          orange: '#F97316',
          'orange-hover': '#EA580C',
          'orange-soft': '#FB923C',
          'orange-deep': '#C2410C',
          offwhite: '#F7F8F5',
          surface: '#FFFFFF',
          text: '#14251F',
          muted: '#52635D',
          border: '#DFE7E2',
          'input-border': '#758881',
        },
      },
      fontFamily: {
        sans: ['var(--font-manrope)', 'system-ui', '-apple-system', 'sans-serif'],
        arabic: ['var(--font-tajawal)', 'system-ui', '-apple-system', 'sans-serif'],
      },
      maxWidth: {
        site: '1320px',
      },
      boxShadow: {
        subtle: '0 1px 2px rgba(16, 28, 25, 0.04), 0 4px 16px rgba(16, 28, 25, 0.04)',
        elevated: '0 8px 30px rgba(16, 28, 25, 0.08)',
        header: '0 4px 20px rgba(11, 61, 50, 0.08)',
      },
      borderRadius: {
        industrial: '10px',
        panel: '14px',
      },
    },
  },
  plugins: [],
};

export default config;
