/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        crimson: {
          50: '#fff1f0',
          100: '#ffdfdc',
          200: '#ffc5c0',
          500: '#b71c1c',
          600: '#9b1515',
          700: '#7e1010',
          800: '#640c0c',
          900: '#410002',
          container: '#FFDAD6',
          onContainer: '#410002',
          primary: '#B71C1C',
        },
        surface: {
          base: '#FEF7F6',
          card: '#FFFFFF',
          variant: '#FFF8F7',
          border: '#F4DDDB',
          darkBase: '#181212',
          darkCard: '#221A1A',
          darkBorder: '#4D3F3E',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '3xl': '24px',
        '4xl': '28px',
      }
    },
  },
  plugins: [],
}
