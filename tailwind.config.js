/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cosmic: {
          black: '#0A0A0A',
          900: '#0D0D0D',
          800: '#111111',
          700: '#1A1A1A',
          600: '#222222',
          500: '#2A2A2A',
          400: '#333333',
        },
        violet: {
          DEFAULT: '#8B00FF',
          light: '#A64DFF',
          dark: '#6600CC',
          glow: 'rgba(139, 0, 255, 0.4)',
          subtle: 'rgba(139, 0, 255, 0.1)',
        },
        cyan: {
          DEFAULT: '#00F0FF',
          light: '#66F5FF',
          dark: '#00C4CC',
          glow: 'rgba(0, 240, 255, 0.4)',
          subtle: 'rgba(0, 240, 255, 0.1)',
        },
      },
      fontFamily: {
        display: ['Sora', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        label: ['Space Grotesk', 'monospace'],
      },
      fontSize: {
        'display-lg': ['clamp(3rem, 8vw, 6rem)', { lineHeight: '1.0', letterSpacing: '-0.03em', fontWeight: '800' }],
        'display-md': ['clamp(2.5rem, 6vw, 4.5rem)', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '700' }],
        'heading-lg': ['clamp(2rem, 4vw, 3rem)', { lineHeight: '1.2', letterSpacing: '-0.01em', fontWeight: '700' }],
        'heading-md': ['clamp(1.5rem, 3vw, 2.25rem)', { lineHeight: '1.3', letterSpacing: '-0.01em', fontWeight: '600' }],
        'heading-sm': ['clamp(1.25rem, 2vw, 1.5rem)', { lineHeight: '1.4', letterSpacing: '0', fontWeight: '600' }],
        'body-lg': ['1.25rem', { lineHeight: '1.6', fontWeight: '400' }],
        'body-md': ['1rem', { lineHeight: '1.6', fontWeight: '400' }],
        'body-sm': ['0.875rem', { lineHeight: '1.5', fontWeight: '400' }],
        'label-md': ['0.875rem', { lineHeight: '1.4', letterSpacing: '0.05em', fontWeight: '500' }],
        'label-sm': ['0.75rem', { lineHeight: '1.4', letterSpacing: '0.08em', fontWeight: '500' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
        '34': '8.5rem',
        '38': '9.5rem',
      },
      borderRadius: {
        'glass': '12px',
        'card': '16px',
        'button': '8px',
      },
      backdropBlur: {
        'glass': '20px',
        'nav': '12px',
      },
      boxShadow: {
        'glow-violet': '0 0 20px rgba(139, 0, 255, 0.3), 0 0 60px rgba(139, 0, 255, 0.1)',
        'glow-cyan': '0 0 20px rgba(0, 240, 255, 0.3), 0 0 60px rgba(0, 240, 255, 0.1)',
        'glow-violet-lg': '0 0 40px rgba(139, 0, 255, 0.4), 0 0 100px rgba(139, 0, 255, 0.15)',
        'glow-cyan-lg': '0 0 40px rgba(0, 240, 255, 0.4), 0 0 100px rgba(0, 240, 255, 0.15)',
        'card': '0 4px 30px rgba(0, 0, 0, 0.3)',
        'card-hover': '0 8px 40px rgba(0, 0, 0, 0.4), 0 0 20px rgba(139, 0, 255, 0.1)',
      },
      backgroundImage: {
        'gradient-violet-cyan': 'linear-gradient(135deg, #8B00FF, #00F0FF)',
        'gradient-violet-dark': 'linear-gradient(180deg, #8B00FF, #6600CC)',
        'gradient-cosmic': 'radial-gradient(ellipse at 50% 0%, rgba(139, 0, 255, 0.15) 0%, transparent 60%)',
        'gradient-nebula': 'radial-gradient(ellipse at 20% 50%, rgba(139, 0, 255, 0.08) 0%, transparent 50%), radial-gradient(ellipse at 80% 50%, rgba(0, 240, 255, 0.05) 0%, transparent 50%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
        'fade-in': 'fade-in 0.6s ease-out forwards',
        'slide-up': 'slide-up 0.6s ease-out forwards',
        'spin-slow': 'spin 12s linear infinite',
        'marquee': 'marquee 30s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'glow-pulse': {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '1' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'slide-up': {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      transitionTimingFunction: {
        'cosmic': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
}
