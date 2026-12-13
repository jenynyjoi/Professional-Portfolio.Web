/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './assets/js/**/*.js'],
  // The existing design ships its own base styles, so Tailwind's reset is off.
  corePlugins: { preflight: false },
  theme: {
    extend: {
      colors: { ink: '#080808', surf: '#F2F2F2', mut: '#777777', line: '#D9D9D9', night: '#171717', cream: '#EDE8DC' },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
        hand: ['Caveat', '"Segoe Script"', 'cursive'],
      },
    },
  },
  plugins: [],
};
