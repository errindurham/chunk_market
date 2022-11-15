<template>
  <div class="relative py-16 bg-white overflow-hidden">
    <div class="relative px-4 sm:px-6 lg:px-8">
      <div class="text-lg max-w-prose mx-auto mb-6">
        <h1 class="mt-2 mb-4 text-3xl text-center leading-8 font-extrabold text-gray-900 sm:text-4xl sm:leading-10">
          {{ page.title || 'title' }}
        </h1>
        <p class="text-xl text-gray-500 leading-8 text-center">
          {{ page.articleDescription }}
        </p>
        <div class="mt-6 flex items-center justify-center">
          <div class="flex-shrink-0">
            <author-avatar :name="page.author" />
          </div>
          <div class="ml-3">
            <p class="text-sm leading-5 font-medium text-gray-900">
              <span class="text-brand-yellow">
                {{ page.author }}
              </span>
            </p>
            <div class="flex text-sm leading-5 text-gray-500">
              <time :datetime="page.date">
                {{ page.formattedDate }}
              </time>
            </div>
          </div>
        </div>
        <div class="flex text-sm items-center justify-center text-gray-500">
          <p>Share this post:</p>
          <ShareNetwork
            v-for="network in networks"
            :network="network.network"
            :key="network.network"
            :style="{ padding: '0.3rem', margin: '0.3rem' }"
            :url="sharing.url"
            :title="sharing.title"
            :description="sharing.description"
          >
            <font-awesome-icon size="lg" class="text-gray-500" :icon="['fab', network.icon]" />
          </ShareNetwork>
        </div>
        <div class="blog-email-capture bright p-8 mt-12 w-96 mx-auto">
          <h1 class="font-semibold text-lg text-brand-black">
            Get subscription retention insights like this right in your inbox.
          </h1>
          <p class="font-medium text-md text-brand-brown">
            Updates from Churnkey's team of experts have been known to change lives.
          </p>
          <!-- <script charset="utf-8" type="text/javascript" src="//js.hsforms.net/forms/v2.js"></script> -->
          <div id="embedded-form-a"></div>
        </div>
      </div>
      <nuxt-content :document="page" class="prose prose-lg text-gray-700 mx-auto mt-16" />
      <div class="blog-email-capture p-8 mt-12 w-96 mx-auto">
        <h1 class="font-semibold text-brand-black">Like what you read?</h1>
        <p class="font-medium text-md text-brand-brown">Get more insights like this, right in your inbox.</p>
        <!-- <script charset="utf-8" type="text/javascript" src="//js.hsforms.net/forms/v2.js"></script> -->
        <div id="embedded-form-b"></div>
      </div>
      <div class="flex text-lg items-center justify-center text-gray-500 mt-6">
        <p>Share this post:</p>
        <ShareNetwork
          v-for="network in networks"
          :network="network.network"
          :key="network.network"
          :style="{ padding: '0.3rem', margin: '0.3rem' }"
          :url="sharing.url"
          :title="sharing.title"
          :description="sharing.description"
        >
          <font-awesome-icon size="lg" class="text-gray-500" :icon="['fab', network.icon]" />
        </ShareNetwork>
      </div>
    </div>
    <section class="pt-20 max-w-screen-2xl container mx-auto">
      <h3 class="text-3xl font-bold text-gray-800 text-center">Other Top Resources</h3>
      <p class="text-lg font-medium text-gray-500 mb-8 text-center max-w-screen-xl mx-auto">
        We keep up with the latest in the world of subscription retention, so you don't have to.
      </p>
      <div class="grid gap-10 mx-auto xl:grid-cols-2 2xl:grid-cols-3 space-y-2">
        <div v-for="page in others" :key="page.name" class="flex flex-col rounded-lg shadow-lg overflow-hidden">
          <div class="flex-shrink-0">
            <nuxt-link :to="`/blog/${page.slug}`" class="text-gray-800">
              <nuxt-img loading="lazy" placeholder class="h-64 w-full object-cover" :src="page.featureImage" alt="" />
            </nuxt-link>
          </div>
          <div class="flex-1 bg-white p-6 flex flex-col justify-between">
            <div class="flex-1">
              <p class="text-sm leading-5 font-medium text-brand-yellow">
                Article
              </p>
              <nuxt-link :to="`/blog/${page.slug}`" class="text-gray-800">
                <h3 class="mt-2 text-xl leading-7 font-semibold text-gray-900">
                  {{ page.title }}
                </h3>
                <p class="mt-3 text-base leading-6 text-gray-500">
                  {{ page.articleDescription }}
                </p>
              </nuxt-link>
            </div>
            <div class="mt-6 flex items-center">
              <div class="flex-shrink-0">
                <author-avatar :name="page.author" />
              </div>
              <div class="ml-3">
                <p class="text-sm leading-5 font-medium text-gray-900">
                  <span class="text-brand-yellow">
                    {{ page.author }}
                  </span>
                </p>
                <div class="flex text-sm leading-5 text-gray-500">
                  <time :datetime="page.date">
                    {{ page.formattedDate }}
                  </time>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section class="pt-20">
      <call-to-action></call-to-action>
    </section>
  </div>
</template>

<script>
import { timeFormat } from 'd3';
import AuthorAvatar from '@/components/UI/AuthorAvatar.vue';
import CallToAction from '@/components/UI/CallToAction.vue';

const formatDate = timeFormat('%B %d, %Y');

const shuffleArray = (arr) => {
  const array = [...arr];
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = array[i];
    array[i] = array[j];
    array[j] = temp;
  }
  return array;
};

export default {
  components: {
    AuthorAvatar,
    CallToAction,
  },
  async asyncData({ $content, params, error }) {
    const slug = params.slug || 'index';
    const page = await $content('blog', slug)
      .fetch()
      .catch((err) => {
        console.log(err);
        // error({ statusCode: 404, message: 'Page not found' })
      });
    page.formattedDate = formatDate(new Date(page.date));
    const pages = await $content('blog')
      // .only(['title', 'description', 'slug'])
      .sortBy('date', 'desc')
      .where({
        public: true,
        title: { $ne: page.title },
        author: { $in: ['Rob Moore', 'Nick Fogle', 'Scott Hurff'] },
      })
      .only(['title', 'description', 'slug', 'date', 'author', 'featureImage'])
      .fetch()
      .catch((err) => {
        console.log(err);
        // error({ statusCode: 404, message: 'Page not found' })
      });
    pages.forEach((p) => {
      p.formattedDate = formatDate(new Date(p.date));
    });

    const others = shuffleArray(pages).slice(0, 3);

    return {
      page,
      others,
    };
  },
  data() {
    return {
      sharing: {
        title: null,
        description: null,
        url: null,
      },
      networks: [
        { network: 'facebook', name: 'Facebook', icon: 'facebook' },
        { network: 'twitter', name: 'Twitter', icon: 'twitter' },
        { network: 'linkedin', name: 'LinkedIn', icon: 'linkedin-in' },
      ],
    };
  },
  created() {
    this.sharing.title = this.page.title;
    this.sharing.description = this.page.articleDescription;
    this.sharing.url = `https://churnkey.co/blog/${this.page.slug}/`;
  },
  mounted() {
    if (window.hbspt) {
      window.hbspt.forms.create({
        region: 'na1',
        portalId: '21117315',
        formId: '0bae1bc8-921e-4b00-b9d4-0d7c97221fcc',
        target: '#embedded-form-a',
      });
      window.hbspt.forms.create({
        region: 'na1',
        portalId: '21117315',
        formId: '0bae1bc8-921e-4b00-b9d4-0d7c97221fcc',
        target: '#embedded-form-b',
      });
    }
  },
  head() {
    const imageSrc = `https://churnkey.co${this.page.seoImage || this.page.featureImage}`;
    return {
      title: this.page.title,
      meta: [
        { hid: 'description', name: 'description', content: this.page.articleDescription },
        { hid: 'author', property: 'author', content: this.page.author },
        // Open Graph
        { hid: 'og:title', property: 'og:title', content: this.page.seoTitle || this.page.title },
        { hid: 'og:image', property: 'og:image', content: imageSrc },
        { hid: 'og:type', property: 'og:type', content: 'article' },
        { hid: 'og:url', property: 'og:url', content: `https://churnkey.co/blog/${this.page.slug}/` },
        {
          hid: 'og:description',
          property: 'og:description',
          content: this.page.seoDescription || this.page.articleDescription,
        },
        // Twitter Card
        { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
        { hid: 'twitter:title', name: 'twitter:title', content: this.page.seoTitle || this.page.title },
        {
          hid: 'twitter:description',
          name: 'twitter:description',
          content: this.page.seoDescription || this.page.articleDescription,
        },
        { hid: 'twitter:image', name: 'twitter:image', content: imageSrc },
      ],
    };
  },
};
</script>

<style lang="scss" scoped>
a .icon.icon-link {
  display: none;
}
</style>
