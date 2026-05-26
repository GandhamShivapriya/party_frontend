/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary:   '#1a237e',
        secondary: '#c62828',
        accent:    '#ffd600',
        bgLight:   '#f5f5f5',
        bgDark:    '#0d0d0d',
        textLight: '#212121',
        textDark:  '#f5f5f5',
      },
      fontFamily: {
        sans:    ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Poppins', 'sans-serif'],
      },
      screens: {
        sm:   '320px',
        md:   '768px',
        lg:   '1024px',
        xl:   '1280px',
        '2xl':'1920px',
      },
    },
  },
  plugins: [],
}
