/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: { ink: '#14102e', plum: '#241447', gold: '#f5b301', cream: '#fff8ec' },
    fontFamily: { display: ['"Baloo 2"', 'system-ui', 'sans-serif'], body: ['Inter', 'system-ui', 'sans-serif'] }
  } },
  plugins: []
};
