/** @type {import('tailwindcss').Config} */
import { join } from 'path';

module.exports = {
  future: {
    removeDeprecatedGapUtilities: true,
    purgeLayersByDefault: true,
  },
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '2rem',
        sm: '2rem',
        lg: '4rem',
        xl: '5rem',
      },
    },
    fontSize: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '3xl': '1.875rem',
      '4xl': '2.25rem',
      '5xl': '3rem',
      '6xl': '4rem',
    },
    extend: {
      colors: {
        'brand-light-blue': '#F9FAFF',
        'brand-gray-blue': '#BAC5EE',
        'brand-yellow': '#f7b200',
        'brand-blue': '#3c5ccf',
        'brand-medium-blue': '#D8DFF6',
        'brand-red': '#ff715b',
        'brand-brown': '#6d6156',
        'brand-light-brown': '#6d615655',
        'brand-medium-brown': '#6d6156bb',
        'brand-sand': '#f8efe6',
        'brand-light-sand': '#f8efe655',
        'brand-dark-sand': '#E2D2C2',
        'brand-black': '#1D1F27',
        'brand-purple': '#bb6bd9',
        'brand-green': '#28a671',
        'brand-light-grey': '#333747',
        'brand-soft-white': '#D8DFF6',
        'brand-soft-sand': '#FCF7F3',
      },
    },
    backgroundSize: {
      auto: 'auto',
      cover: 'cover',
      contain: 'contain',
      stretch: '100vw 100%',
    },
    zIndex: {
      auto: 'auto',
      'override-intercom': 2147484001,
      '0': 0,
      '10': 10,
      '20': 20,
      '30': 30,
      '40': 40,
      '50': 50,
    },
  },
  variants: {},
  plugins: [require('@tailwindcss/typography'), require('@tailwindcss/aspect-ratio', require('@tailwindcss/forms'))],
  build: {
    postcss: {
      plugins: {
        tailwindcss: join(__dirname, 'tailwind.config.js'),
        'postcss-pxtorem': {
          propList: ['*', '!border*'],
        },
      },
    },
  },
  purge: {
    enabled: process.env.NODE_ENV === 'production',
    content: [
      'components/**/*.vue',
      'layouts/**/*.vue',
      'content/**/*.md',
      'pages/**/*.vue',
      'plugins/**/*.js',
      'nuxt.config.js',
    ],
  },
};
