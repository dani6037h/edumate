/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['EduMate UI', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        persian: ['EduMate UI', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#f0efff', 100: '#e4e1ff', 200: '#c9c4ff', 300: '#aaa2ff', 400: '#887cf9',
          500: '#6b5cf0', 600: '#5b4ce3', 700: '#493bc7', 800: '#3c31a8', 900: '#302783',
        },
        accent: {
          50: '#fff7ed', 100: '#ffedd5', 200: '#fed7aa', 300: '#fdba74', 400: '#fb923c',
          500: '#f97316', 600: '#ea580c', 700: '#c2410c', 800: '#9a3412', 900: '#7c2d12',
        },
        neutral: {
          50: '#f7f8fc', 100: '#f1f3f9', 200: '#e4e7ef', 300: '#cbd1df', 400: '#929bb0',
          500: '#667085', 600: '#475467', 700: '#344054', 800: '#202939', 900: '#171b2e',
        },
        teal: {
          50: '#f0fdfa', 100: '#ccfbf1', 200: '#99f6e4', 300: '#5eead4', 400: '#2dd4bf',
          500: '#14b8a6', 600: '#0d9488', 700: '#0f766e', 800: '#115e59', 900: '#134e4a',
        },
        amber: {
          50: '#fffbeb', 100: '#fef3c7', 200: '#fde68a', 300: '#fcd34d', 400: '#fbbf24',
          500: '#f59e0b', 600: '#d97706', 700: '#b45309', 800: '#92400e', 900: '#78350f',
        },
        red: {
          50: '#fef2f2', 100: '#fee2e2', 200: '#fecaca', 300: '#fca5a5', 400: '#f87171',
          500: '#ef4444', 600: '#dc2626', 700: '#b91c1c', 800: '#991b1b', 900: '#7f1d1d',
        },
      },
      borderRadius: {
        base: '0.75rem', md: '0.875rem', lg: '1rem', xl: '1.125rem', '2xl': '1.5rem', '3xl': '1.75rem',
      },
      boxShadow: {
        base: '0 2px 6px rgba(20, 28, 55, 0.035), 0 14px 34px rgba(20, 28, 55, 0.045)',
        soft: '0 8px 24px rgba(20, 28, 55, 0.06)',
        lifted: '0 14px 36px rgba(20, 28, 55, 0.1)',
      },
      animation: {
        'fade-in': 'fadeIn 180ms ease-out',
        'slide-in': 'slideIn 220ms ease-out',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideIn: { '0%': { transform: 'translateY(8px)', opacity: '0' }, '100%': { transform: 'translateY(0)', opacity: '1' } },
      },
    },
  },
  plugins: [],
};
