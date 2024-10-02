export default {
  target: 'static',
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
    script: [
      { src: 'https://identity.netlify.com/v1/netlify-identity-widget.js', async: true, defer: true, hid: 'net-id' },
      // { src: '/js/rewardful.js', async: true, defer: true, hid: 'rewardful-internal' },
      // {
      //  src: 'https://r.wdfl.co/rw.js',
      //  'data-rewardful': 'c63b77',
      //  'data-domains': 'churnkey.co, app.churnkey.co',
      //  async: true,
      //  defer: true,
      //  hid: 'rewardful',
      // },
      // { src: '/js/savvycal.js', async: true, defer: true, hid: 'savvycal' },
      { src: '/js/gtag.js', async: true, defer: true, hid: 'gtag' },
      {
        src: 'https://s3-us-west-2.amazonaws.com/b2bjsstore/b/5DNXY8HPPVO0/reb2b.js.gz',
        async: true,
      },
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
  plugins: [
    '@/plugins/element',
    '@/plugins/fontawesome',
    { src: '@/plugins/mixpanel', mode: 'client' },
    { src: '@/plugins/reb2b2', mode: 'client' },
  ],
  /*
   ** Nuxt.js dev-modules
   */
  buildModules: [
    '@nuxt/image',
    '@hexdigital/nuxt-intercom',
    '@nuxtjs/tailwindcss',
    [
      '@nuxtjs/google-analytics',
      {
        id: 'UA-178140882-1',
      },
    ],
  ],
  /*
   ** Nuxt.js modules
   */
  modules: [
    'vue-social-sharing/nuxt',
    '@nuxtjs/robots',
    '@nuxt/content',
    '@nuxtjs/axios',
    '@nuxtjs/dotenv',
    '@nuxtjs/gtm',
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
    [
      'nuxt-linkedin-pixel-module',
      {
        partnerId: '5564297',
        disabled: false,
      },
    ],
  ],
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
  // for nuxt-img
  image: {
    provider: 'static',
  },
  gtm: {
    id: 'GTM-5M72WPM',
  },
  intercom: {
    appId: 'twj4mtir',
    scriptDefer: true,
    autoBoot: true,
  },
  router: {
    middleware: 'redirects',
    trailingSlash: false,
  },
  // generate dynamic routes
  // generate: {
  //   async routes() {
  //     const { $content } = require('@nuxt/content');
  //     const files = await $content('blog')
  //       .only(['path'])
  //       .fetch();
  //     return files.map((file) => (file.path === '/index' ? '/' : file.path.replace('blog', 'blog')));
  //   },
  // },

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
