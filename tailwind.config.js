/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ghost: {
          bg: '#f5f3ff',
          card: '#ffffff',
          border: '#e9e4ff',
          accent: '#6d5dfc',
          'accent-light': '#8b7dfd',
          muted: '#9ca3af',
          text: '#1e1b4b',
          'text-secondary': '#6b6b8a',
          success: '#16a34a',
          warning: '#d97706',
          danger: '#dc2626',
        },
      },
    },
  },
  plugins: [],
}

