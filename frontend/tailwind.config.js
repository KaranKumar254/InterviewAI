export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        background: '#050816',
        card: '#0F172A',
        primary: '#6366F1',
        accent: '#8B5CF6',
        success: '#22C55E',
        warning: '#F59E0B',
        danger: '#EF4444',
        ink: '#FFFFFF',
        muted: '#94A3B8',
      },
      boxShadow: {
        premium: '0 24px 80px rgba(99, 102, 241, 0.28)',
        soft: '0 20px 60px rgba(15, 23, 42, 0.55)',
      },
      backgroundImage: {
        mesh: 'radial-gradient(circle at top left, rgba(99,102,241,.25), transparent 32%), radial-gradient(circle at top right, rgba(139,92,246,.18), transparent 28%), linear-gradient(180deg, rgba(5,8,22,1) 0%, rgba(8,15,34,1) 100%)',
      },
      borderRadius: {
        xl2: '1.35rem',
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        pulseGlow: 'pulseGlow 3s ease-in-out infinite',
        grid: 'gridMove 18s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-16px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 0 rgba(99,102,241,0.2)' },
          '50%': { boxShadow: '0 0 36px rgba(99,102,241,0.45)' },
        },
        gridMove: {
          '0%': { backgroundPosition: '0 0, 0 0' },
          '100%': { backgroundPosition: '120px 120px, 0 0' },
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
