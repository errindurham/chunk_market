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
        'brand-red': '#ff715b',
        'brand-brown': '#6d6156',
        'brand-light-brown': '#6d615655',
        'brand-medium-brown': '#6d6156bb',
        'brand-sand': '#f8efe6',
        'brand-light-sand': '#f8efe655',
        'brand-black': '#1D1F27',
        'brand-purple': '#bb6bd9',
        'brand-green': '#28a671',
      },
    },
  },
  variants: {},
  plugins: [require('@tailwindcss/typography'), require('@tailwindcss/aspect-ratio', require('@tailwindcss/forms'))],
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
