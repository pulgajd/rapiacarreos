/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'transporte-naranja': '#FF6B00',
        'transporte-oscuro': '#1A1A1A',
      }
    },
  },
  plugins: [],
}