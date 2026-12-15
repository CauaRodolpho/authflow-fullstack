/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: { extend: { colors: { ds: { 'dialog': 'var(--ds-dialog)' }, void: 'rgb(var(--ds-canvas-rgb) / <alpha-value>)', panel: 'rgb(var(--ds-panel-rgb) / <alpha-value>)', sao: { blue: 'rgb(var(--ds-brand-blue-rgb) / <alpha-value>)', cyan: 'rgb(var(--ds-brand-cyan-rgb) / <alpha-value>)', sky: 'rgb(var(--ds-brand-sky-rgb) / <alpha-value>)', violet: 'rgb(var(--ds-brand-violet-rgb) / <alpha-value>)' } }, fontFamily: { sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'] }, boxShadow: { 'ds-inset-shadow-2': 'var(--ds-inset-shadow-2)', 'ds-inset-shadow-3': 'var(--ds-inset-shadow-3)', holo: '0 0 40px var(--ds-tone-003)' } } },
  plugins: [],
}
