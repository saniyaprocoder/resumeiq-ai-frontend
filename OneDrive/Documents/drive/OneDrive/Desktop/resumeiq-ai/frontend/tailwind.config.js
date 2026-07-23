/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: { ink: '#10233f', ocean: '#246bfe', mist: '#f5f8ff' },
      boxShadow: { soft: '0 18px 55px rgba(31, 80, 156, 0.12)' },
    },
  },
  plugins: [],
}
