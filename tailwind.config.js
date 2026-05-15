/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
    // include keep-react theme CSS so Tailwind can extract candidates
    './node_modules/keep-react/lib/theme/**/*.min.css',
  ],
  theme: {
    extend: {
      colors: {
        // keep-react theme expects these classes to exist (e.g. bg-metal-200)
        // Define full range to satisfy all `@apply bg-metal-*` in keep-react.
        metal: {
          50: '#F8FAFC',
          100: '#EEF2F7',
          200: '#E2E8F0',
          300: '#CBD5E1',
          400: '#94A3B8',
          500: '#64748B',
          600: '#475569',
          700: '#334155',
          800: '#1F2937',
          900: '#0F172A',
        },
      },
    },
  },
  plugins: [],
}


