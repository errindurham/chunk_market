module.exports = {
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        'brand-yellow': '#f7b200',
        'brand-blue': '#3c5ccf',
        'brand-red': '#ff715b',
        'brand-brown': '#6d6156',
        'brand-sand': '#f8efe6',
        'brand-black': '#1D1F27',
      },
    },
  },
  variants: {},
  plugins: [],
  purge: {
    enabled: process.env.NODE_ENV === 'production',
    content: ['components/**/*.vue', 'layouts/**/*.vue', 'pages/**/*.vue', 'plugins/**/*.js', 'nuxt.config.js'],
  },
};
