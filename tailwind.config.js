/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      // Цветовая палитра существующего сайта КПППК
      colors: {
        primary: {
          DEFAULT: '#17366b',
          dark: '#10284f',
          light: '#356ABA',
        },
        accent: {
          DEFAULT: '#4299FE',
          dark: '#356ABA',
        },
        ink: { DEFAULT: '#1a2740', muted: '#4b5873' },
        page: '#f6f7fb',
        line: '#e1e5ee',
        band: '#e7eef8',
        photo: '#dde3ee',
        danger: {
          DEFAULT: '#FF0000',
          dark: '#B30000',
        },
        gray: {
          muted: '#f2f2f2',
          border: 'rgba(60, 60, 60, 0.12)',
          borderHover: 'rgba(60, 60, 60, 0.29)',
        },
      },
      fontFamily: {
        museo: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        rubik: ['"Rubik"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      fontWeight: {
        '100': '100',
        '300': '300',
        '500': '500',
        '700': '700',
        '900': '900',
      },
      animation: {
        'spin-slow': 'spin 3s linear infinite',
      },
    },
  },
  plugins: [],
};
