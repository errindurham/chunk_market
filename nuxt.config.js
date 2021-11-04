export default {
  mode: 'universal',
  components: true,
  /*
   ** Headers of the page
   */
  head: {
    title: process.env.npm_package_name || '',
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      {
        hid: 'description',
        name: 'description',
        content: process.env.npm_package_description || '',
      },
      { hid: 'fb:app_id', property: 'fb:app_id', content: '2823603811217754' },
    ],
    script: [
      { src: 'https://identity.netlify.com/v1/netlify-identity-widget.js' },
      { src: 'js/rewardful.js' },
      { src: 'https://r.wdfl.co/rw.js', 'data-rewardful': 'c63b77', 'data-domains': 'churnkey.co, app.churnkey.co' },
      { src: 'js/gtag.js' },
    ],
    link: [
      { rel: 'icon', href: '/favicon.ico' },
      {
        rel: 'stylesheet',
        href: 'https://cdn.jsdelivr.net/npm/katex@0.11.0/dist/katex.min.css',
      },
      // {
      //   rel: 'stylesheet',
      //   href: 'https://fonts.googleapis.com/css2?family=Inter:wght@470;656;820&display=swap',
      // },
    ],
  },
  /*
   ** Customize the progress-bar color
   */
  loading: { color: '#fff' },
  /*
   ** Global CSS
   */
  css: ['@/assets/scss/main.scss', '@fortawesome/fontawesome-svg-core/styles.css'],
  /*
   ** Plugins to load before mounting the App
   */
  plugins: ['@/plugins/element', '@/plugins/fontawesome'],
  /*
   ** Nuxt.js dev-modules
   */
  buildModules: [
    '@nuxtjs/tailwindcss',
    '@hexdigital/nuxt-intercom',
    // [
    //   '@nuxtjs/google-analytics',
    //   {
    //     id: 'UA-178140882-1',
    //   },
    // ],
    // Doc: https://github.com/nuxt-community/eslint-module
    // '@nuxtjs/eslint-module',
    // Doc: https://github.com/nuxt-community/gtm-module
    // '@nuxtjs/gtm',
  ],
  intercom: {
    appId: 'twj4mtir',
  },
  /*
   ** Nuxt.js modules
   */
  modules: [
    'vue-social-sharing/nuxt',
    '@nuxtjs/robots',
    '@nuxt/content',
    // Doc: https://axios.nuxtjs.org/usage
    '@nuxtjs/axios',
    // Doc: https://github.com/nuxt-community/dotenv-module
    '@nuxtjs/dotenv',
    [
      'nuxt-facebook-pixel-module',
      {
        /* module options */
        track: 'PageView',
        pixelId: '109137350908075',
        autoPageView: true,
        disabled: false,
      },
    ],
    // '@nuxtjs/gtm',
  ],
  // gtm: {
  //   enabled: true,
  //   debug: true,
  //   id: 'GTM-5M72WPM',
  //   pageTracking: true,
  //   scriptURL: 'https://www.googletagmanager.com/gtag/js',
  //   pageViewEventName: 'page_view',
  // },
  hooks: {
    'content:file:beforeInsert': async (document, database) => {
      if (document.extension === '.json' && document.body) {
        const data = await database.markdown.toJSON(document.body);
        Object.assign(document, data);
      }
    },
  },
  /*
   ** Axios module configuration
   ** See https://axios.nuxtjs.org/options
   */
  axios: {},
  // generate dynamic routes
  generate: {
    async routes() {
      const { $content } = require('@nuxt/content');
      const files = await $content('blog')
        .only(['path'])
        .fetch();
      return files.map((file) => (file.path === '/index' ? '/' : file.path.replace('blog', 'blog')));
    },
  },

  content: {
    markdown: {
      remarkPlugins: ['remark-unwrap-images', 'remark-math'],
      rehypePlugins: ['rehype-katex'],
    },
    liveEdit: false,
  },
  static: {
    prefix: false,
  },
  /*
   ** Build configuration
   */
  build: {
    transpile: [/^element-ui/],
    /*
     ** You can extend webpack config here
     */
    extend(config, ctx) {},
  },
};
