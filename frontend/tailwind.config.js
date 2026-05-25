/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Uplift palette — soft purples and teals
        uplift: {
          50:  '#f3f0ff',
          100: '#e9e4ff',
          200: '#d5ccff',
          300: '#b9a8ff',
          400: '#9b7dff',
          500: '#7c52f5',
          600: '#6b3de8',
          700: '#5b2dd4',
          800: '#4b25af',
          900: '#3d1e8e',
        },
        teal: {
          50:  '#effcfa',
          100: '#d8f8f2',
          200: '#b5f0e7',
          300: '#82e3d6',
          400: '#4acec0',
          500: '#2ab3a7',
          600: '#1f9089',
          700: '#1d7370',
          800: '#1c5c5a',
          900: '#1b4c4a',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 16px 0 rgba(124,82,245,0.08)',
      },
    },
  },
  plugins: [],
};
