/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      screens: {
        'xs': '375px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'var(--font-manrope)', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['var(--font-mono)', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      colors: {
        // Clinical Accent Palette (Deep Teal & Precision Medical Tones)
        clinical: {
          50:  '#f0fdfa',
          100: '#ccfbf1',
          200: '#99f6e4',
          300: '#5eead4',
          400: '#2dd4bf',
          500: '#14b8a6',
          600: '#0d9488',
          700: '#0f766e',
          800: '#115e59',
          900: '#134e4a',
          950: '#042f2e',
          DEFAULT: 'var(--brand-clinical)',
        },
        // Semantic Canvas & Surface Tokens
        canvas: {
          DEFAULT: 'var(--canvas-bg)',
          subtle: 'var(--surface-subtle)',
        },
        surface: {
          DEFAULT: 'var(--surface-card)',
          subtle: 'var(--surface-subtle)',
          hover: 'var(--surface-hover)',
          border: 'var(--border-hairline)',
        },
        // Status Tokens with WCAG AA compliance
        status: {
          safe: {
            DEFAULT: 'var(--status-safe)',
            bg: 'var(--status-safe-bg)',
            border: 'var(--status-safe-border)',
          },
          caution: {
            DEFAULT: 'var(--status-caution)',
            bg: 'var(--status-caution-bg)',
            border: 'var(--status-caution-border)',
          },
          risk: {
            DEFAULT: 'var(--status-risk)',
            bg: 'var(--status-risk-bg)',
            border: 'var(--status-risk-border)',
          },
        },
        // Backward-compatible color tokens
        neon: {
          DEFAULT: '#0f766e',
          400: '#2dd4bf',
          500: '#14b8a6',
          600: '#0f766e',
          dark: '#0b0f17',
          glow: 'rgba(15, 118, 110, 0.15)',
        },
        dark: {
          bg: '#0b0f17',
          surface: '#111622',
          card: '#111622',
          cardHover: '#161f2e',
          border: '#1e293b',
          borderLight: 'rgba(255, 255, 255, 0.08)',
          muted: '#94a3b8',
          subtle: '#64748b',
        },
        pharma: {
          black:  '#0b0f17',
          dark:   '#111622',
          mid:    '#64748b',
          border: '#1e293b',
          light:  '#161f2e',
          white:  '#ffffff',
        },
      },
      borderRadius: {
        'xs': '4px',
        'sm': '6px',
        DEFAULT: '6px',
        'md': '8px',
        'lg': '8px',
        'xl': '10px',
        '2xl': '12px',
        '3xl': '16px',
      },
      boxShadow: {
        'hairline': '0 0 0 1px var(--border-hairline)',
        'subtle': '0 1px 2px 0 rgba(0, 0, 0, 0.04)',
        'card': '0 1px 3px 0 rgba(0, 0, 0, 0.04), 0 1px 2px -1px rgba(0, 0, 0, 0.04)',
      },
      animation: {
        'fade-in': 'fade-in 0.2s cubic-bezier(0.16, 1, 0.3, 1) both',
      },
      keyframes: {
        'fade-in': {
          from: { opacity: '0', transform: 'translateY(4px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
