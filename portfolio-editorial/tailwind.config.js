/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#181715',
        'text-primary': '#EBE7E0',
        'text-muted': '#8B867E',
        border: '#2E2C28',
        accent: '#D15336',
      },
      fontFamily: {
        serif: ['"Instrument Serif"', '"PP Editorial New"', 'serif'],
        sans: ['"Inter"', '"Suisse Int\'l"', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Berkeley Mono"', 'monospace'],
      },
      fontSize: {
        display: ['clamp(2.5rem, 10vw, 10rem)', { lineHeight: '0.9', letterSpacing: '-0.02em' }],
        h2: ['clamp(2rem, 4vw, 3.5rem)', { lineHeight: '1.1' }],
        body: ['clamp(1rem, 1.2vw, 1.125rem)', { lineHeight: '1.6' }],
        meta: ['clamp(0.75rem, 0.8vw, 0.875rem)', { letterSpacing: '0.05em' }],
      },
      spacing: {
        'xs': '0.5rem',
        'sm': '1rem',
        'md': '2.5rem',
        'lg': '6rem',
        'xl': 'clamp(4rem, 15vw, 16rem)',
        'outer': 'max(24px, 5vw)',
      },
      transitionTimingFunction: {
        'heavy-snap': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'mechanical-snap': 'cubic-bezier(0.22, 1, 0.36, 1)',
      }
    },
  },
  plugins: [],
}
