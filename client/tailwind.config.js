/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f4f6f4',
          100: '#e2e7e2',
          200: '#c7d0c7',
          300: '#a3b0a2',
          400: '#798877',
          500: '#2C322E', // Brand deep slate-olive green
          600: '#252B27',
          700: '#1F221E',
          800: '#171A17',
          900: '#101210',
        },
        secondary: {
          50: '#fcfcfb',
          100: '#f3f4f1',
          200: '#e4e7e1',
          300: '#ccd3c7',
          400: '#adbca6',
          500: '#8C9688', // Sage green accent
          600: '#757F72',
          700: '#5E665C',
          800: '#484E46',
          900: '#323631',
        },
        accent: {
          50: '#fafbfa',
          100: '#f1f4f0',
          200: '#e2e7e0',
          300: '#cdd7c9',
          400: '#b0c0aa',
          500: '#ECEFEA', // Cream/off-white brand color
          600: '#c8cdc5',
          700: '#a0a59e',
          800: '#797c77',
          900: '#535652',
        },
        dark: {
          DEFAULT: '#282D27', // Dark charcoal/olive background
          50: '#3f473e',
          100: '#353B34',
          200: '#2C322E',
          300: '#282D27',
          400: '#202420',
          500: '#181b18',
        },
        surface: {
          light: '#ECEFEA', // Light cream surface
          dark: '#282D27',  // Dark slate-olive surface
        },
      },
      fontFamily: {
        heading: ['Playfair Display', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        accent: ['Cormorant Garamond', 'Georgia', 'serif'],
      },
      fontSize: {
        'display': ['5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'hero': ['4rem', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
        'title': ['3rem', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'subtitle': ['1.5rem', { lineHeight: '1.5' }],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'slide-down': 'slideDown 0.6s ease-out',
        'scale-in': 'scaleIn 0.4s ease-out',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      transitionDuration: {
        '400': '400ms',
      },
    },
  },
  plugins: [],
};
