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
          50: '#f0f4f0',
          100: '#d1dbd1',
          200: '#b2c2b3',
          300: '#8ba58c',
          400: '#5c8560',
          500: '#2C3E2D',
          600: '#253427',
          700: '#1e2a20',
          800: '#172019',
          900: '#101612',
        },
        secondary: {
          50: '#f7f5f1',
          100: '#e8e3db',
          200: '#d5cdc0',
          300: '#bfb39f',
          400: '#a59880',
          500: '#8B7E66',
          600: '#756953',
          700: '#5f5443',
          800: '#493f33',
          900: '#332c24',
        },
        accent: {
          50: '#faf8f5',
          100: '#ede8e0',
          200: '#ddd4c7',
          300: '#cabda8',
          400: '#b5a58e',
          500: '#A69578',
          600: '#8a7a62',
          700: '#6e604e',
          800: '#53483b',
          900: '#3a3229',
        },
        dark: {
          DEFAULT: '#1A1A1A',
          50: '#2a2a2a',
          100: '#242424',
          200: '#1e1e1e',
          300: '#181818',
          400: '#121212',
          500: '#0a0a0a',
        },
        surface: {
          light: '#FAFAF8',
          dark: '#242424',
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
