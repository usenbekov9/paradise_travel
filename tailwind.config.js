/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0EA5E9',
        secondary: '#0284C7',
        accent: '#F59E0B',
        background: '#F8FAFC',
        text: '#0F172A',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
      },
      boxShadow: {
        glass: '0 8px 32px rgba(14, 165, 233, 0.12)',
        card: '0 4px 24px rgba(15, 23, 42, 0.08)',
        'card-hover': '0 12px 40px rgba(14, 165, 233, 0.2)',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)',
        'gradient-accent': 'linear-gradient(135deg, #F59E0B 0%, #F97316 100%)',
        'gradient-hero': 'linear-gradient(135deg, rgba(14,165,233,0.9) 0%, rgba(2,132,199,0.85) 50%, rgba(15,23,42,0.7) 100%)',
      },
    },
  },
  plugins: [],
};
