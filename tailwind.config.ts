import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Jastech brand colors
        primary: {
          DEFAULT: 'rgb(var(--bu-primary) / <alpha-value>)',
          foreground: 'rgb(var(--bu-primary-fg) / <alpha-value>)',
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
        navy: {
          DEFAULT: '#1e3a5f',
          50: '#f0f4f8',
          100: '#d9e2ec',
          200: '#bcccdc',
          300: '#9fb3c8',
          400: '#829ab1',
          500: '#627d98',
          600: '#486581',
          700: '#334e68',
          800: '#243b53',
          900: '#1e3a5f',
        },
        accent: {
          DEFAULT: '#06b6d4',
          50: '#ecfeff',
          100: '#cffafe',
          200: '#a5f3fc',
          300: '#67e8f9',
          400: '#22d3ee',
          500: '#06b6d4',
          600: '#0891b2',
          700: '#0e7490',
          800: '#155e75',
          900: '#164e63',
        },
        // beui motion components → retro palette (channel vars in retro.css)
        background: 'rgb(var(--bu-background) / <alpha-value>)',
        foreground: 'rgb(var(--bu-foreground) / <alpha-value>)',
        muted: { DEFAULT: 'rgb(var(--bu-muted) / <alpha-value>)', foreground: 'rgb(var(--bu-muted-fg) / <alpha-value>)' },
        card: { DEFAULT: 'rgb(var(--bu-card) / <alpha-value>)', foreground: 'rgb(var(--bu-foreground) / <alpha-value>)' },
        popover: { DEFAULT: 'rgb(var(--bu-card) / <alpha-value>)', foreground: 'rgb(var(--bu-foreground) / <alpha-value>)' },
        border: 'rgb(var(--bu-border) / <alpha-value>)',
        'border-strong': 'rgb(var(--bu-border-strong) / <alpha-value>)',
        input: 'rgb(var(--bu-border) / <alpha-value>)',
        ring: 'rgb(var(--bu-ring) / <alpha-value>)',
        success: 'rgb(var(--bu-success) / <alpha-value>)',
        warning: 'rgb(var(--bu-warning) / <alpha-value>)',
        destructive: { DEFAULT: 'rgb(var(--bu-destructive) / <alpha-value>)', foreground: 'rgb(var(--bu-primary-fg) / <alpha-value>)' },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      fontFamily: {
        sans: ['var(--font-jp)', 'sans-serif'],
        japanese: ['var(--font-jp)', 'sans-serif'],
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(calc(-100% - var(--gap, 1rem)))' },
        },
        'marquee-vertical': {
          from: { transform: 'translateY(0)' },
          to: { transform: 'translateY(calc(-100% - var(--gap, 1rem)))' },
        },
        'slide-in-from-right': {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.5s ease-out',
        'slide-in': 'slide-in-from-right 0.3s ease-out',
        marquee: 'marquee 30s linear infinite',
        'marquee-vertical': 'marquee-vertical 30s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;
