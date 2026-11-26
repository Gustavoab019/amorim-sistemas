/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          // `blue` foi removido: tinha o mesmo hex do `gold` desde o rebrand,
          // por isso `brand-blue` pintava dourado. Não estava em uso em lado
          // nenhum — ficava à espera de enganar quem o lesse pelo nome.
          gold: "#B8945D",
          bronze: "#8E6E3E",
          ink: "#18212A",
          ivory: "#F7F3EC",
          paper: "#EFE8DE",
          sage: "#7A836F",
          gray: "#8A8F98"
        }
      },
      fontFamily: {
        sans: ['Avenir Next', 'var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem', letterSpacing: '0' }],
        'sm': ['0.875rem', { lineHeight: '1.5rem', letterSpacing: '0' }],
        'base': ['1rem', { lineHeight: '1.75rem', letterSpacing: '0' }],
        'lg': ['1.125rem', { lineHeight: '1.875rem', letterSpacing: '0' }],
        'xl': ['1.25rem', { lineHeight: '2rem', letterSpacing: '0' }],
        '2xl': ['1.5rem', { lineHeight: '2.25rem', letterSpacing: '0' }],
        '3xl': ['1.875rem', { lineHeight: '2.5rem', letterSpacing: '0' }],
        '4xl': ['2.25rem', { lineHeight: '2.75rem', letterSpacing: '0' }],
        '5xl': ['3rem', { lineHeight: '3.5rem', letterSpacing: '0' }],
        '6xl': ['3.75rem', { lineHeight: '4.25rem', letterSpacing: '0' }],
        '7xl': ['4.5rem', { lineHeight: '5rem', letterSpacing: '0' }],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'scale-in': 'scaleIn 0.4s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        }
      },
      boxShadow: {
        'soft': '0 2px 8px rgba(0, 0, 0, 0.04), 0 1px 3px rgba(0, 0, 0, 0.06)',
        'medium': '0 4px 12px rgba(0, 0, 0, 0.06), 0 2px 4px rgba(0, 0, 0, 0.08)',
        'large': '0 8px 24px rgba(0, 0, 0, 0.08), 0 4px 8px rgba(0, 0, 0, 0.1)',
      }
    }
  },
  plugins: []
};
