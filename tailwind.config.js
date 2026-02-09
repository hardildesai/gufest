/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'gothic': ['"League Gothic"', 'sans-serif'],
        'spartan': ['"League Spartan"', 'sans-serif'],
        'instrument': ['"Instrument Sans"', 'sans-serif'],
        'rothefight': ['ROTHEFIGHT', 'sans-serif'],
        'lockonvelline': ['LOCKONVELLINE', 'sans-serif'],
        'sports': ['Anton', 'sans-serif'],
        'montserrat': ['Montserrat', 'sans-serif'],
        'night': ['"Alex Brush"', 'cursive']
      },
    },
  },
  plugins: [],
}

