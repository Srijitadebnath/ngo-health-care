/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0F766E', // Soft Teal / Medical Blue (Teal 700)
          light: '#14B8A6', // Teal 500
          dark: '#0D9488', // Teal 600
        },
        secondary: {
          DEFAULT: '#F8F9FA', // White/Grey
          accent: '#3B82F6', // Blue for secondary actions
        },
        accent: {
          success: '#16A34A', // Green
          warning: '#F59E0B', // Orange
          danger: '#DC2626', // Red
        },
        background: '#F0FDFA', // Light Teal Tint background
        surface: '#FFFFFF',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.8s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}
