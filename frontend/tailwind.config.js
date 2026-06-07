/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        surface: {
          DEFAULT: '#1a1a2e',
          50: '#f0f0f5',
          100: '#d8d8e8',
          200: '#b0b0d0',
          300: '#8888b8',
          400: '#5f5f9f',
          500: '#3d3d7a',
          600: '#2d2d5e',
          700: '#1f1f45',
          800: '#16162f',
          900: '#0f0f1f',
          950: '#0a0a15',
        },
        accent: {
          DEFAULT: '#7c5cfc',
          50: '#f0ecff',
          100: '#dcd3ff',
          200: '#bba8ff',
          300: '#9a7dff',
          400: '#7c5cfc',
          500: '#6344e0',
          600: '#4e33b8',
          700: '#3b2690',
          800: '#291a68',
          900: '#180f40',
        },
        emerald: {
          50: '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
          800: '#065f46',
          900: '#064e3b',
          950: '#022c22',
        },
        danger: {
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#fca5a5',
          400: '#f87171',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
          800: '#991b1b',
          900: '#7f1d1d',
          950: '#450a0a',
        },
        neon: {
          cyan: '#00e5ff',
          green: '#39ff94',
          pink: '#ff3cac',
          amber: '#ffb347',
          purple: '#bf5af2',
        }
      },
      boxShadow: {
        'glow-sm': '0 0 15px -3px rgba(124, 92, 252, 0.3)',
        'glow-md': '0 0 25px -5px rgba(124, 92, 252, 0.4)',
        'glow-lg': '0 0 40px -5px rgba(124, 92, 252, 0.5)',
        'glow-accent': '0 0 30px -4px rgba(124, 92, 252, 0.6), 0 0 60px -8px rgba(124, 92, 252, 0.3)',
        'glow-cyan': '0 0 30px -4px rgba(0, 229, 255, 0.4), 0 0 60px -8px rgba(0, 229, 255, 0.15)',
        'glow-pink': '0 0 30px -4px rgba(255, 60, 172, 0.4)',
        'inner-glow': 'inset 0 1px 1px 0 rgba(255, 255, 255, 0.06)',
        'card': '0 8px 32px rgba(0, 0, 0, 0.3)',
        'card-hover': '0 20px 60px rgba(0, 0, 0, 0.5), 0 0 30px rgba(124, 92, 252, 0.08)',
        'card-elevated': '0 24px 80px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(124, 92, 252, 0.08)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'mesh-1': 'radial-gradient(at 40% 20%, hsla(262,80%,50%,0.08) 0px, transparent 50%), radial-gradient(at 80% 0%, hsla(189,80%,50%,0.06) 0px, transparent 50%), radial-gradient(at 0% 50%, hsla(355,80%,50%,0.04) 0px, transparent 50%)',
        'mesh-aurora': 'radial-gradient(ellipse at 20% 50%, rgba(124, 92, 252, 0.08) 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(0, 229, 255, 0.06) 0%, transparent 50%), radial-gradient(ellipse at 60% 80%, rgba(255, 60, 172, 0.04) 0%, transparent 50%)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        'float-delayed': 'float 7s ease-in-out 2s infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s ease-in-out infinite',
        'gradient-shift': 'gradient-shift 8s ease infinite',
        'gradient-rotate': 'gradientRotate 6s linear infinite',
        'fade-in-up': 'fadeInUp 0.6s ease-out',
        'fade-in': 'fadeIn 0.4s ease-out',
        'slide-in-left': 'slideInLeft 0.4s ease-out',
        'slide-in-right': 'slideInRight 0.4s ease-out',
        'skeleton': 'skeleton 1.8s ease-in-out infinite',
        'slide-up': 'slideUp 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
        'slide-down': 'slideDown 0.25s ease-in',
        'count-up': 'countUp 0.6s ease-out',
        'scale-in': 'scaleIn 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        'blur-in': 'blurIn 0.4s ease-out',
        'border-rotate': 'borderRotate 4s linear infinite',
        'ripple': 'ripple 0.6s ease-out',
        'breathe': 'breathe 4s ease-in-out infinite',
        'aurora': 'aurora 15s ease infinite',
        'dash': 'dash 1.5s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        gradientRotate: {
          '0%': { '--angle': '0deg' },
          '100%': { '--angle': '360deg' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        skeleton: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(16px) scale(0.96)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        slideDown: {
          '0%': { opacity: '1', transform: 'translateY(0) scale(1)' },
          '100%': { opacity: '0', transform: 'translateY(16px) scale(0.96)' },
        },
        countUp: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '60%': { opacity: '1' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        blurIn: {
          '0%': { opacity: '0', filter: 'blur(8px)' },
          '100%': { opacity: '1', filter: 'blur(0)' },
        },
        borderRotate: {
          '0%': { '--border-angle': '0deg' },
          '100%': { '--border-angle': '360deg' },
        },
        ripple: {
          '0%': { transform: 'scale(0)', opacity: '0.5' },
          '100%': { transform: 'scale(4)', opacity: '0' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(124, 92, 252, 0.2)' },
          '50%': { boxShadow: '0 0 40px rgba(124, 92, 252, 0.4), 0 0 60px rgba(124, 92, 252, 0.15)' },
        },
        breathe: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.05)' },
        },
        aurora: {
          '0%, 100%': {
            backgroundPosition: '50% 50%',
            backgroundSize: '300% 300%',
          },
          '25%': {
            backgroundPosition: '0% 50%',
          },
          '50%': {
            backgroundPosition: '100% 50%',
            backgroundSize: '200% 200%',
          },
          '75%': {
            backgroundPosition: '50% 0%',
          },
        },
        dash: {
          '0%': { strokeDashoffset: '1000' },
          '100%': { strokeDashoffset: '0' },
        },
      },
    },
  },
  plugins: [],
}