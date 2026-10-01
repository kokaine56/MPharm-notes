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
        background: '#07080C',
        surface: '#0f111a',
        primary: '#4f46e5',
        'primary-hover': '#4338ca',
        'primary-foreground': '#ffffff',
        'surface-light': '#ffffff',
        'background-light': '#f8fafc',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}
