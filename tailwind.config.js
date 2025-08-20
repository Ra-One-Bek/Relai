// tailwind.config.ts

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  safelist: [
    'rotate-y-180',
    'preserve-3d',
    'backface-hidden',
    'perspective',
  ],
  theme: {
    extend: {
      keyframes: {
        'pulse-neon': {
          '0%, 100%': {
            transform: 'scale(1)',
            boxShadow: '0 0 25px rgba(59, 130, 246, 0.8), 0 0 50px rgba(99, 102, 241, 0.4)',
            opacity: '1',
          },
          '50%': {
            transform: 'scale(1.01)',
            boxShadow: '0 0 35px rgba(59, 130, 246, 1), 0 0 70px rgba(99, 102, 241, 0.6)',
            opacity: '0.9',
          },
        },
        'gradient-x': {
          '0%, 100%': {
            'background-position': '0% 50%',
          },
          '50%': {
            'background-position': '100% 50%',
          },
        },
        snakeBorder: {
          '0%': { backgroundPosition: '0% 0%' },
          '100%': { backgroundPosition: '400% 0%' },
        },

        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },

        'slide-down': {
          '0%': { transform: 'translateY(-100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        appear: {
          '0%': { opacity: '0', filter: 'blur(10px)' },
          '100%': { opacity: '1', filter: 'blur(0)' },
        },
        gearCardFadeIn: {
          '0%': { opacity: 0, transform: 'translateY(20px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
      animation: {
        'pulse-neon': 'pulse-neon 3s ease-in-out infinite',
        'gradient-x': 'gradient-x 8s ease infinite',
        snakeBorder: 'snakeBorder 2s linear infinite',
        'fade-up': 'fade-up 0.8s ease-out forwards',
        'slide-down': 'slide-down 0.9s ease-out forwards',
        'blur-in': 'appear 1s ease-out forwards',
        'gear-card-fade': 'gearCardFadeIn 0.6s ease-out forwards',
      },
      transitionProperty: {
        all: 'all',
      },
      transformOrigin: {
        'center-top': 'center top',
      },
    },
  },
  plugins: [],
};
