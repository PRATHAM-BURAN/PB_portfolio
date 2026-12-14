/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: ['selector', ':root:has(> head > meta[name="color-scheme"][content="dark"])'],
  theme: {
    extend: {
      colors: {
        beige: {
          warm: 'var(--bg-primary)',
          secondary: 'var(--bg-secondary)',
        },
        cream: 'var(--bg-surface)',
        rose: {
          dusty: 'var(--accent-dusty)',
          muted: 'var(--accent-muted)',
          deep: 'var(--accent-deep)',
        },
        charcoal: 'var(--text-primary)',
        muted: 'var(--text-muted)',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        editorial: '0 18px 50px -24px rgba(48, 42, 42, 0.16)',
        'editorial-hover': '0 24px 60px -20px rgba(150, 108, 112, 0.24)',
      },
    },
  },
  plugins: [],
};
