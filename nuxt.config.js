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
      {
        src: 'https://s3-us-west-2.amazonaws.com/b2bjsstore/b/5DNXY8HPPVO0/reb2b.js.gz',
        async: true,
      },
      {
        innerHTML: `
          window.reb2b = window.reb2b || [];
          if (!window.reb2b.invoked) {
            window.reb2b.invoked = true;
            window.reb2b.methods = ["identify", "collect"];
            window.reb2b.factory = function (method) {
              return function () {
                var args = Array.prototype.slice.call(arguments);
                args.unshift(method);
                window.reb2b.push(args);
                return window.reb2b;
              };
            };
            for (var i = 0; i < window.reb2b.methods.length; i++) {
              var key = window.reb2b.methods[i];
              window.reb2b[key] = window.reb2b.factory(key);
            }
            window.reb2b.load = function (key) {
              var script = document.createElement("script");
              script.type = "text/javascript";
              script.async = true;
              script.src = "https://s3-us-west-2.amazonaws.com/b2bjsstore/b/" + key + "/reb2b.js.gz";
              var first = document.getElementsByTagName("script")[0];
              first.parentNode.insertBefore(script, first);
            };
            window.reb2b.SNIPPET_VERSION = "1.0.1";
            window.reb2b.load("5DNXY8HPPVO0");
          }
        `,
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
  plugins: ['@/plugins/element', '@/plugins/fontawesome', { src: '@/plugins/mixpanel', mode: 'client' }],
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
    '@nuxtjs/redirect-module',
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
  ** Redirects: relies on Nuxt.js Redirect module
  */
  redirect: [
    { from: '^/feature/dunning$', to: '/feature/payment-recovery', statusCode: 301 },  // without trailing slash
    { from: '^/feature/dunning/$', to: '/feature/payment-recovery', statusCode: 301 }, // with trailing slash  
  ],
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
