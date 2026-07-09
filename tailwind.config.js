/** @type {import('tailwindcss').Config} */
// Tokens map onto the CSS custom properties defined in src/index.css so the
// design system stays the single source of truth. Use e.g. `bg-surface`,
// `text-accent`, `font-display`, `text-display-lg`, `tracking-head`.
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base: 'var(--bg-base)',
        surface: 'var(--bg-surface)',
        elevated: 'var(--bg-elevated)',
        sunken: 'var(--bg-sunken)',
        'border-default': 'var(--border-default)',
        'border-subtle': 'var(--border-subtle)',
        'border-strong': 'var(--border-strong)',
        high: 'var(--text-high)',
        mid: 'var(--text-mid)',
        low: 'var(--text-low)',
        accent: 'var(--accent)',
        'accent-hover': 'var(--accent-hover)',
        'accent-pressed': 'var(--accent-pressed)',
        'accent-wash': 'var(--accent-wash)',
        'status-open': 'var(--status-open)',
      },
      fontFamily: {
        display: 'var(--font-display)',
        head: 'var(--font-head)',
        body: 'var(--font-body)',
        stat: 'var(--font-stat)',
      },
      fontSize: {
        'display-xl': ['var(--text-display-xl)', { lineHeight: 'var(--leading-display)' }],
        'display-lg': ['var(--text-display-lg)', { lineHeight: 'var(--leading-display)' }],
        'display-md': ['var(--text-display-md)', { lineHeight: 'var(--leading-display)' }],
        'head-xl': ['var(--text-head-xl)', { lineHeight: 'var(--leading-head)' }],
        'head-lg': ['var(--text-head-lg)', { lineHeight: 'var(--leading-head)' }],
        'head-md': ['var(--text-head-md)', { lineHeight: 'var(--leading-head)' }],
        'head-sm': ['var(--text-head-sm)', { lineHeight: 'var(--leading-head)' }],
        'body-lg': ['var(--text-body-lg)', { lineHeight: 'var(--leading-body)' }],
        'body-md': ['var(--text-body-md)', { lineHeight: 'var(--leading-body)' }],
        'body-sm': ['var(--text-body-sm)', { lineHeight: 'var(--leading-body)' }],
        'body-xs': ['var(--text-body-xs)', { lineHeight: 'var(--leading-body)' }],
        'stat-xl': ['var(--text-stat-xl)', { lineHeight: 'var(--leading-stat)' }],
        'stat-lg': ['var(--text-stat-lg)', { lineHeight: 'var(--leading-stat)' }],
        'stat-md': ['var(--text-stat-md)', { lineHeight: 'var(--leading-stat)' }],
        'stat-sm': ['var(--text-stat-sm)', { lineHeight: 'var(--leading-stat)' }],
      },
      letterSpacing: {
        display: 'var(--tracking-display)',
        head: 'var(--tracking-head)',
        stat: 'var(--tracking-stat)',
      },
      borderRadius: {
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        pill: 'var(--radius-pill)',
      },
      boxShadow: {
        sm: 'var(--shadow-sm)',
        md: 'var(--shadow-md)',
        lg: 'var(--shadow-lg)',
        'accent-glow': 'var(--shadow-accent-glow)',
      },
      maxWidth: {
        wrap: '1200px',
      },
    },
  },
  plugins: [],
}
