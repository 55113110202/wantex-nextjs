/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#E65C00',
        'background-light': '#FFFFFF',
        'background-dark': '#000000',
        'card-light': '#F3F4F6',
        'card-dark': '#111111',
        'text-light': '#111827',
        'text-dark': '#FFFFFF',
        'text-secondary-light': '#6B7280',
        'text-secondary-dark': '#9CA3AF'
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '0.25rem',
      },
    },
  },
  plugins: [],
}