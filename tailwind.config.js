/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#ffffff',
        surface: '#fafafa',
        surface2: '#f4f4f4',
        ink: '#111111',
        panel: '#ffffff',
        lav: '#f4f4f4',
        lav2: '#eaeaea',
        line: '#e6e6e6',
        muted: '#605f5f',
        brand: '#111111',
        brand2: '#262626',
        obsidian: '#0a0a0a',
        obsidian2: '#141414',
        landed: '#1c7a52',
        warn: '#9a5a00',
        danger: '#b3261e',
      },
      fontFamily: {
        sans: ['Geist', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'Times New Roman', 'serif'],
      },
      boxShadow: {
        soft: '0 12px 40px -12px rgba(0, 0, 0, 0.12)',
        dark: '0 20px 50px -15px rgba(0, 0, 0, 0.45)',
      },
    },
  },
  plugins: [],
};
