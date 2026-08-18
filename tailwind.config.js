/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#6C4EE3',
          light: '#8A72EB',
          dark: '#5837D0',
        },
        blush: '#FDEAF0',
        lavender: '#E8E4FB',
        surface: '#F8F8FC',
        'surface-dark': '#1E1B2E',
        footer: '#15121F',
        ink: '#1A1A2E',
        muted: '#6B6B80',
      },
      fontFamily: {
        sans: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        xl2: '1.5rem',
        xl3: '2rem',
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(108, 78, 227, 0.25)',
        card: '0 8px 24px -8px rgba(26, 26, 46, 0.12)',
      },
    },
  },
  plugins: [],
}
