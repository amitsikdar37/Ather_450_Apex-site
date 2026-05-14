/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'ather-green': '#00C853',
        'cosmic-blue': '#0A1B2A',
        'ather-orange': '#FF6B00',
        'canvas-white': '#FFFFFF',
        'canvas-offwhite': '#F2F2F2',
        'canvas-dark': '#0A0A0A',
        'canvas-grey': '#1A1A1A',
        'canvas-light-grey': '#888888',
      },
      fontFamily: {
        sans: ['"Inter"', 'sans-serif'], // Fallback if PP Neue Montreal isn't loaded
      },
      transitionTimingFunction: {
        'custom-ease': 'cubic-bezier(0.76, 0, 0.24, 1)',
      }
    },
  },
  plugins: [],
}
