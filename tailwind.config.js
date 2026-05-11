// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class', // Active le mode sombre basé sur la classe 'dark'
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Définissez vos couleurs ici.
        // Par exemple, pour le mode clair par défaut :
        'bg': 'var(--bg)',
        'bg-light': 'var(--bg-light)',
        'text': 'var(--text)',
        'text-light': 'var(--text-light)',
        'text-h': 'var(--text-h)',
        'accent': 'var(--accent)',
        'accent-dark': 'var(--accent-dark)',
        'accent-bg': 'var(--accent-bg)',
        'border': 'var(--border)',
      },
      fontFamily: {
        // Assurez-vous que 'Clash Display' est bien importé via CSS ou un autre moyen
        sans: ['Inter', 'sans-serif'], // Police par défaut
        heading: ['Clash Display', 'sans-serif'], // Police pour les titres
      },
    },
  },
  plugins: [],
}