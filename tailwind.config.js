/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        gold:  '#d4a843',
        gold2: '#e8bf5a',
        bg:    '#07070c',
        bg2:   '#0c0c14',
        bg3:   '#11111c',
        bdr:   '#1c1c2e',
        bdr2:  '#252538',
        t1:    '#f0ede8',
        t2:    '#c8c4bc',
        t3:    '#8a8680',
        t4:    '#4a4740',
        grn:   '#2ec27e',
        danger:'#e05454',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans:  ['"Source Sans 3"', 'system-ui', 'sans-serif'],
        mono:  ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
