/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // TECHSAGE Dark Futuristic Theme
        primary: {
          50: '#f3e8ff',
          100: '#e9d5ff',
          200: '#d8b4fe',
          300: '#c084fc',
          400: '#a855f7',
          500: '#9333ea',
          600: '#7e22ce',
          700: '#6b21a8',
          800: '#581c87',
          900: '#3f0f5c',
        },
        dark: {
          50: '#f7f7f9',
          100: '#ececf1',
          200: '#d9d9e3',
          300: '#c5c5d2',
          400: '#adadbc',
          500: '#9999a6',
          600: '#747480',
          700: '#585861',
          800: '#3c3c47',
          900: '#1c1c24',
          950: '#0f0f1e',
        },
        accent: {
          cyan: '#00e5ff',
          pink: '#ff006e',
          lime: '#00ff41',
        },
      },
      backgroundColor: {
        base: '#0f0f1e',
        elevated: '#1a1a2e',
        card: '#16213e',
      },
      gradients: {
        neon: 'linear-gradient(135deg, #9333ea 0%, #7e22ce 100%)',
        purpleGlow: 'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)',
      },
      boxShadow: {
        neon: '0 0 20px rgba(168, 85, 247, 0.5)',
        neomGlow: '0 0 30px rgba(236, 72, 153, 0.4)',
        soft: '0 10px 30px rgba(0, 0, 0, 0.3)',
        card: '0 4px 15px rgba(147, 51, 234, 0.15)',
      },
      borderRadius: {
        xl: '16px',
        '2xl': '20px',
        '3xl': '24px',
      },
      animation: {
        pulse: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        glow: 'glow 2s ease-in-out infinite',
      },
      keyframes: {
        glow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(168, 85, 247, 0.5)' },
          '50%': { boxShadow: '0 0 30px rgba(168, 85, 247, 0.8)' },
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['Fira Code', 'monospace'],
      },
    },
  },
  plugins: [],
}
