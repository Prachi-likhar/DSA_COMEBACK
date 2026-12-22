/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        canvas: {
          light: '#F3F6FB',
          dark: '#101A30',
        },
        ink: {
          light: '#14213D',
          dark: '#EEF2FA',
        },
        line: {
          beginner: '#0072CE',
          explorer: '#00896F',
          builder: '#B4409A',
          challenger: '#D9480F',
        },
        accent: {
          50: '#EEF2FF',
          100: '#E0E7FF',
          200: '#C7D2FE',
          400: '#818CF8',
          500: '#6366F1',
          600: '#4F46E5',
          700: '#4338CA',
        },
      },
      fontFamily: {
        sans: ['Nunito', 'Overpass', 'system-ui', '-apple-system', 'sans-serif'],
        nunito: ['Nunito', 'system-ui', 'sans-serif'],
        mono: ['Fira Code', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      keyframes: {
        'bloom-in': {
          '0%': { transform: 'scale(0.75) translateY(6px)', opacity: '0.7' },
          '65%': { transform: 'scale(1.08) translateY(-2px)', opacity: '1' },
          '100%': { transform: 'scale(1) translateY(0)', opacity: '1' },
        },
        'leaf-fall': {
          '0%': { transform: 'translate3d(0, -12vh, 0) rotate(0deg)', opacity: '0' },
          '12%': { opacity: '0.9' },
          '50%': { transform: 'translate3d(38px, 50vh, 0) rotate(140deg)' },
          '88%': { opacity: '0.85' },
          '100%': { transform: 'translate3d(-24px, 108vh, 0) rotate(290deg)', opacity: '0' },
        },
        'rain-fall': {
          '0%': { transform: 'translate3d(0, -15vh, 0)', opacity: '0' },
          '15%': { opacity: '0.75' },
          '100%': { transform: 'translate3d(-32px, 108vh, 0)', opacity: '0.15' },
        },
        'thunder-soft': {
          '0%, 72%, 78%, 100%': { opacity: '0' },
          '73%': { opacity: '0.32' },
          '74.5%': { opacity: '0.08' },
          '75.5%': { opacity: '0.26' },
        },
        'bolt-flash': {
          '0%, 72%, 77%, 100%': { opacity: '0' },
          '73%': { opacity: '0.95' },
          '74.5%': { opacity: '0.2' },
          '75.5%': { opacity: '0.85' },
        },
        'cloud-drift': {
          '0%, 100%': { transform: 'translateX(0)' },
          '50%': { transform: 'translateX(26px)' },
        },
        'pop-in': {
          '0%': { opacity: '0', transform: 'translateY(8px) scale(0.98)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'pulse-soft': {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.02)' },
        },
      },
      animation: {
        'bloom-in': 'bloom-in 0.65s ease-out both',
        'leaf-fall': 'leaf-fall linear infinite',
        'rain-fall': 'rain-fall 0.75s linear infinite',
        'thunder-soft': 'thunder-soft 7s ease-in-out infinite',
        'bolt-flash': 'bolt-flash 7s ease-in-out infinite',
        'cloud-drift': 'cloud-drift 14s ease-in-out infinite',
        'pop-in': 'pop-in 0.28s ease-out both',
        'pulse-soft': 'pulse-soft 2.6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
