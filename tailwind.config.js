/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f5f4',
          100: '#dce6e3',
          200: '#b9ccc8',
          300: '#8ab2ab',
          400: '#6d9992',
          500: '#56807a',
          600: '#446762',
          700: '#2e4d4a',
          800: '#1c3533',
          900: '#0e271d',
          950: '#07140e',
        },
        gold: {
          50: '#fdf8f0',
          100: '#faeedc',
          200: '#f5dcb9',
          300: '#efc88a',
          400: '#e8b05c',
          500: '#d8a747',
          600: '#c4903a',
          700: '#a67230',
          800: '#87592a',
          900: '#6e4924',
          950: '#3a2310',
        },
        slate: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
          950: '#020617',
        },
        emerald: {
          500: '#25D366',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
      animation: {
        'ping-slow': 'ping 3s cubic-bezier(0, 0, 0.2, 1) infinite',
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}