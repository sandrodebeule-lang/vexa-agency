/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#101585',
        secondary: {
          teal: '#006B6B',
          green: '#004D40'
        },
        neutral: '#E6DCCE',
        accent: {
          green: '#00A86B',
          yellow: '#FFC300'
        }
      },
      fontFamily: {
        'heading': ['Montserrat', 'Lato', 'sans-serif'],
        'body': ['Merriweather', 'serif'],
      }
    },
  },
  plugins: [],
};