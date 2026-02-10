/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'gridiron-green': {
          50: '#f0f9f4',
          100: '#daf1e3',
          200: '#b8e3cb',
          300: '#88ceac',
          400: '#55b389',
          500: '#339970',
          600: '#247a5a',
          700: '#1e624a',
          800: '#1a4e3c',
          900: '#164032',
        },
        'field-gold': {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
        },
      },
      fontFamily: {
        'display': ['Inter', 'system-ui', 'sans-serif'],
        'body': ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
