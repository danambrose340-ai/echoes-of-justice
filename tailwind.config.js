/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'justice-black': '#0A0A0A',
        'justice-charcoal': '#1A1A1A',
        forest: { DEFAULT: '#1E5631', light: '#2A7343', dark: '#143D22' },
        gold: { DEFAULT: '#C9A227', light: '#E3C565', dark: '#A8841C' },
        'justice-gray': '#707076',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['Hellios Gothic', 'Merriweather', 'Georgia', 'serif'],
      },
      minHeight: {
        screen: '100vh',
      },
    },
  },
  plugins: [],
};