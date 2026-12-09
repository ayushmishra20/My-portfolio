/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', '"Helvetica Neue"', 'Arial', 'sans-serif'],
        sans: ['"Inter"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        bg: 'var(--bg)',
        surface: 'var(--surface)',
        'surface-alt': 'var(--surface-alt)',
        ink: 'var(--ink)',
        muted: 'var(--muted)',
        border: 'var(--border)',
        yellow: 'var(--yellow)',
        cobalt: 'var(--cobalt)',
        mint: 'var(--mint)',
        coral: 'var(--coral)',
      },
      boxShadow: {
        'nb-sm': '4px 4px 0 var(--shadow)',
        'nb-md': '6px 6px 0 var(--shadow)',
        'nb-lg': '8px 8px 0 var(--shadow)',
        'nb-3': '3px 3px 0 var(--shadow)',
      },
    },
  },
  plugins: [],
};
