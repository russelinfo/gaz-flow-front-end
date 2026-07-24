/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1.25rem',
        sm: '1.5rem',
        lg: '2rem',
        xl: '2.5rem',
      },
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1200px',
        '2xl': '1320px',
      },
    },
    extend: {
      colors: {
        // Pleingaz brand palette — vivid red on clean white.
        brand: {
          50: '#fff1f1',
          100: '#ffdfdf',
          200: '#ffc5c5',
          300: '#ff9d9d',
          400: '#ff6464',
          500: '#f5333a',
          600: '#e30613', // primary brand red (logo)
          700: '#bf0410',
          800: '#9e0813',
          900: '#830e16',
          950: '#480105',
        },
        flame: {
          amber: '#ffb200',
          orange: '#ff7a00',
          yellow: '#ffd23f',
        },
        ink: {
          DEFAULT: '#1a1416',
          soft: '#4a3f42',
          muted: '#7a6d70',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(227, 6, 19, 0.18)',
        card: '0 4px 24px -8px rgba(26, 20, 22, 0.12)',
        glow: '0 0 0 1px rgba(227,6,19,0.08), 0 20px 50px -20px rgba(227,6,19,0.35)',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #e30613 0%, #bf0410 100%)',
        'brand-radial': 'radial-gradient(circle at 30% 20%, #f5333a 0%, #bf0410 55%, #830e16 100%)',
        'flame-gradient': 'linear-gradient(180deg, #ffd23f 0%, #ff7a00 55%, #e30613 100%)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        flicker: {
          '0%, 100%': { transform: 'scaleY(1) translateY(0)', opacity: '1' },
          '50%': { transform: 'scaleY(1.08) translateY(-2px)', opacity: '0.92' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'spin-slow': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) both',
        'fade-in': 'fade-in 0.8s ease both',
        float: 'float 6s ease-in-out infinite',
        flicker: 'flicker 2.4s ease-in-out infinite',
        marquee: 'marquee 28s linear infinite',
        'spin-slow': 'spin-slow 22s linear infinite',
      },
    },
  },
  plugins: [],
}
