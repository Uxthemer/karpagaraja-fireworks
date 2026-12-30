/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: { ink: '#141936', night: '#070b24', gold: '#ffb020', coral: '#ff4d2e', cream: '#f5f6fb' },
    fontFamily: { display: ['"Bricolage Grotesque"', 'Manrope', 'sans-serif'], body: ['Manrope', 'system-ui', 'sans-serif'] }
  } },
  plugins: []
};
