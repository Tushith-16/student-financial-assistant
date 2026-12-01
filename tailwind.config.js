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
          50: '#f0f5ff',
          100: '#e0ecff',
          200: '#c7dcff',
          300: '#99bffe',
          400: '#6497f8',
          500: '#3b71f3',
          600: '#2554e8',
          700: '#1d41d4',
          800: '#1d37ab',
          900: '#1c3187',
          950: '#111f52',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
        'card': '0 10px 30px -5px rgba(0, 0, 0, 0.06)',
        'glow': '0 0 25px rgba(59, 113, 243, 0.25)',
      }
    },
  },
  plugins: [],
}
