/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#04060f',
          900: '#070b1a',
          800: '#0b1226',
          700: '#111a33',
        },
        electric: {
          400: '#4da3ff',
          500: '#1f7bff',
          600: '#0a5cff',
        },
        neon: '#38e1ff',
        // Deep indigo page background (reference).
        indigo: {
          900: '#2A2950',
          800: '#353461', // page background
          700: '#413F73',
        },
        // Warm light theme (carried down from the hero).
        cream: {
          50: '#FBF9F5',
          100: '#F5F1EC', // page background
          200: '#EFE9E1', // raised surface
          300: '#E6DED3', // hairlines / borders
        },
        bark: {
          900: '#1E1B18', // headings (logo colour)
          700: '#404040', // nav / strong text
          500: '#6B6560', // body copy
          400: '#8A8178', // muted / captions
        },
        clay: {
          300: '#EBA265',
          400: '#E0894A',
          500: '#C86A2A', // accent
          600: '#A8501A',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        tenor: ['"Tenor Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 60px -12px rgba(56,225,255,0.55)',
        'glow-lg': '0 0 120px -20px rgba(31,123,255,0.6)',
        card: '0 20px 60px -25px rgba(0,0,0,0.9)',
        // Warm light-theme shadows.
        soft: '0 4px 20px rgba(42,37,32,0.08)',
        'soft-lg': '0 12px 40px rgba(42,37,32,0.15)',
      },
      backdropBlur: {
        xs: '2px',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        pulseGlow: {
          '0%,100%': { opacity: '0.55' },
          '50%': { opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        pulseGlow: 'pulseGlow 4s ease-in-out infinite',
        shimmer: 'shimmer 8s linear infinite',
        'shimmer-marquee': 'marquee 26s linear infinite',
      },
    },
  },
  plugins: [],
}
