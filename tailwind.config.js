/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        ember: {
          50: '#fff3ed',
          100: '#ffe2d1',
          200: '#ffc09e',
          300: '#ff9860',
          400: '#ff6f2e',
          500: '#f24e0f',
          600: '#d33907',
          700: '#ac2c08',
          800: '#89250d',
          900: '#70210f',
        },
        charcoal: {
          50: '#f6f6f6',
          100: '#e7e7e7',
          200: '#d1d1d1',
          300: '#b0b0b0',
          400: '#888888',
          500: '#6d6d6d',
          600: '#5d5d5d',
          700: '#4f4f4f',
          800: '#0f0f0f',
          900: '#080808',
          950: '#040404',
        },
      },
      fontFamily: {
        display: ['"Bebas Neue"', '"Playfair Display"', 'sans-serif'],
        body: ['"Cormorant Garamond"', 'serif'],
        sans: ['"Jost"', 'sans-serif'],
      },
      backgroundImage: {
        'ember-gradient': 'linear-gradient(135deg, #ffc09e 0%, #f24e0f 50%, #ac2c08 100%)',
      },
      animation: {
        'fade-in': 'fadeIn 1s ease-in-out forwards',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulseSlow 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        pulseSlow: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.6 },
        },
      },
      boxShadow: {
        'ember': '0 0 40px -5px rgba(242, 78, 15, 0.4)',
        'ember-lg': '0 0 80px -10px rgba(242, 78, 15, 0.5)',
      },
    },
  },
  plugins: [],
}
