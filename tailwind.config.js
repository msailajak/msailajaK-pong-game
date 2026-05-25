/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ghost: {
          bg: '#0a0a0f',
          card: '#13131a',
          border: '#1e1e2e',
          accent: '#7c6cfc',
          'accent-light': '#a99dfd',
          muted: '#6b7280',
          text: '#f4f4f8',
          'text-secondary': '#9ca3af',
          success: '#22c55e',
          warning: '#f59e0b',
          danger: '#ef4444',
        },
      },
    },
  },
  plugins: [],
}

