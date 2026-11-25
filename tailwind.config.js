/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#12352f', paper: '#f7f7f2', mint: '#dff5e9', lime: '#c8f169', coral: '#ff8066', sky: '#dceaf7'
      },
      fontFamily: { sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'], display: ['Georgia', 'serif'] },
      boxShadow: { card: '0 10px 30px rgba(18, 53, 47, .08)' }
    }
  },
  plugins: []
}
