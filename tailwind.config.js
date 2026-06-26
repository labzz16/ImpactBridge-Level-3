/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          black: '#0a0908',
          dark: '#22333b',
          light: '#eae0d5',
          accent: '#c6ac8f',
          brown: '#5e503f',
        }
      },
      boxShadow: {
        brand: '0 8px 25px rgba(0, 0, 0, 0.08)',
      },
      borderRadius: {
        brand: '16px',
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
