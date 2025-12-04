/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#E31E24', // Automotive Red
          dark: '#B91C21',
        },
        secondary: {
          DEFAULT: '#1F2937', // Dark Gray
          light: '#374151',
        },
        accent: {
          DEFAULT: '#F59E0B', // Amber/Gold for premium feel
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
