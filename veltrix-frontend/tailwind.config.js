/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#FAFAFC', // Off-white
        foreground: '#0F172A', // Deep navy
        primary: '#4338CA', // Indigo
        'primary-hover': '#3730A3',
        accent: '#8B5CF6', // Violet
        surface: '#FFFFFF',
        border: '#E2E8F0',
        muted: '#64748B',
        'muted-bg': '#F1F5F9'
      },
      fontFamily: {
        sans: ['"Inter"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 40px -2px rgba(15, 23, 42, 0.05)',
        'float': '0 10px 40px -10px rgba(15, 23, 42, 0.08)',
        'glow': '0 4px 20px rgba(67, 56, 202, 0.15)'
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
