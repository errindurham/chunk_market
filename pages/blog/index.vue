<template>
  <div class="bg-white pt-12 pb-20 px-4 sm:px-6 lg:pt-20 lg:pb-28 lg:px-8">
    <div class="container">
      <div class="text-center">
        <h2 class="text-3xl lg:text-5xl leading-9 font-extrabold text-gray-900 sm:text-4xl sm:leading-10">
          Build a Healthier Subscription Business
        </h2>
        <p class="mt-3 max-w-2xl mx-auto text-2xl leading-7 text-gray-500 sm:mt-6">
          Notes, resources, and feature launches from the team behind Churnkey
        </p>
        <div class="blog-email-capture blog-index bright p-8 mt-12 w-72 md:w-96 mx-auto">
          <!-- <script charset="utf-8" type="text/javascript" src="//js.hsforms.net/forms/v2.js"></script> -->
          <div id="embedded-form-main"></div>
        </div>
      </div>
      <!-- Featured posts -->
      <section class="text-gray-600 body-font">
        <div class="container px-5 pt-16 pb-12 mx-auto flex flex-wrap">
          <!-- main feature -->
          <div class="xl:w-1/2 w-full mb-10 xl:mb-0 rounded-lg overflow-hidden">
            <div class="flex flex-col rounded-lg overflow-hidden">
              <div class="flex-shrink-0">
                <nuxt-link :to="`/blog/${mainFeature.slug}`" class="text-gray-800">
                  <nuxt-img
                    loading="lazy"
                    placeholder
                    class="h-2/3 w-full object-cover"
                    :src="mainFeature.featureImage"
                    alt=""
                  />
                </nuxt-link>
              </div>
              <div class="flex-1 bg-white p-6 flex flex-col justify-between">
                <div class="flex-1">
                  <p class="text-sm leading-5 font-medium text-brand-yellow">
                    Deep Dive
                  </p>
                  <nuxt-link :to="`/blog/${mainFeature.slug}`" class="text-gray-800">
                    <h3 class="mt-2 text-xl leading-7 font-semibold text-gray-900">
                      {{ mainFeature.title }}
                    </h3>
                    <p class="mt-3 text-base leading-6 text-gray-500">
                      {{ mainFeature.articleDescription }}
                    </p>
                  </nuxt-link>
                </div>
                <div class="mt-6 flex items-center">
                  <div class="flex-shrink-0">
                    <author-avatar :name="mainFeature.author" />
                  </div>
                  <div class="ml-3">
                    <p class="text-sm leading-5 font-medium text-gray-900">
                      <span class="text-brand-yellow">
                        {{ mainFeature.author }}
                      </span>
                    </p>
                    <div class="flex text-sm leading-5 text-gray-500">
                      <time :datetime="mainFeature.date">
                        {{ mainFeature.formattedDate }}
                      </time>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="flex flex-col flex-wrap xl:pb-6 -mb-10 xl:w-1/2 xl:pl-12 xl:text-left text-left">
            <p v-if="true" class="text-brand-black font-semibold text-2xl mb-4">Top Resources</p>
            <div v-for="page in featured" :key="page.name" class="flex flex-col mb-0 xl:items-start items-start">
              <div class="flex flex-col mb-10 xl:items-start items-start">
                <div v-if="false" class="w-12 h-12 inline-flex items-center justify-start">
                  <p class="text-brand-blue font-semibold">Featured</p>
                </div>
                <div class="flex-grow">
                  <div class="flex space-x-4">
                    <div class="flex-grow">
                      <h2 class="text-gray-900 text-lg title-font font-semibold mb-3">{{ page.title }}</h2>
                      <p class="leading-relaxed text-base">
                        {{ page.articleDescription }}
                      </p>
                      <nuxt-link :to="`/blog/${page.slug}`" class="mt-3 text-indigo-500 inline-flex items-center">
                        Read More
                        <svg
                          fill="none"
                          stroke="currentColor"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          class="w-4 h-4 ml-2"
                          viewBox="0 0 24 24"
                        >
                          <path d="M5 12h14M12 5l7 7-7 7"></path>
                        </svg>
                      </nuxt-link>
                    </div>
                    <div class="w-48 flex-grow-0 flex-shrink-0 hidden lg:block">
                      <nuxt-link :to="`/blog/${page.slug}`" class="text-gray-800">
                        <nuxt-img
                          loading="lazy"
                          placeholder
                          class="h-auto w-48 object-fill rounded-lg"
                          :src="page.featureImage"
                          alt=""
                        />
                      </nuxt-link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section class="max-w-lg xl:px-8 xl:max-w-none">
        <h3 class="text-2xl font-bold text-brand-black">Latest Feature Launches</h3>
        <p class="text-lg font-medium text-gray-500 mb-6">
          We release product updates every two weeks. You’ll find release notes on the big features here.
        </p>
        <div class="grid gap-10 mx-auto xl:grid-cols-2 2xl:grid-cols-3 space-y-2">
          <div
            v-for="page in productUpdates"
            :key="page.name"
            class="flex flex-col rounded-lg border-solid border-2 border-text-brand-black overflow-hidden"
          >
            <div class="flex-shrink-0">
              <nuxt-link :to="`/blog/${page.slug}`" class="text-gray-800">
                <nuxt-img loading="lazy" placeholder class="h-64 w-full object-cover" :src="page.featureImage" alt="" />
              </nuxt-link>
            </div>
            <div class="flex-1 bg-white p-6 flex flex-col justify-between">
              <div class="flex-1">
                <p class="text-sm leading-5 font-semibold" style="color: #a21caf">
                  Product Update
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
                    <span class="text-brand-black">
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

      <section class="max-w-lg xl:px-8 xl:max-w-none mt-16">
        <h3 class="text-2xl font-bold text-brand-black">Guides and Resources</h3>
        <p class="text-lg font-medium text-gray-500 mb-6">
          We keep up with the latest in the world of subscription retention, so you don't have to.
        </p>
        <div class="grid gap-10 mx-auto xl:grid-cols-2 2xl:grid-cols-3 space-y-2">
          <div
            v-for="page in pages"
            :key="page.name"
            class="flex flex-col rounded-lg border-solid border-2 overflow-hidden"
          >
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
                    <span class="text-brand-black">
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
    </div>
    <section class="mt-16">
      <call-to-action></call-to-action>
    </section>
  </div>
</template>

<script>
import { timeFormat } from 'd3';
import CallToAction from '@/components/UI/CallToAction.vue';
import AuthorAvatar from '@/components/UI/AuthorAvatar.vue';

const formatDate = timeFormat('%B %d, %Y');

const meta = {
  title: `Blog | Churnkey`,
  description: 'The latest and greatest strategies for SaaS companies to reduce churn.',
  image: 'https://churnkey.co/img/og-image-22.jpg',
};

export default {
  name: 'Blog',
  components: {
    CallToAction,
    AuthorAvatar,
  },
  async asyncData({ $content, error }) {
    const pages = await $content('blog')
      // .only(['title', 'description', 'slug'])
      .sortBy('date', 'desc')
      .where({
        public: true,
      })
      .only(['title', 'articleDescription', 'slug', 'date', 'author', 'featureImage'])
      .fetch()
      .catch((err) => {
        console.log(err);
        // error({ statusCode: 404, message: 'Page not found' })
      });
    pages.forEach((p) => {
      p.formattedDate = formatDate(new Date(p.date));
    });
    let mainFeature;
    const productUpdates = [];
    const featured = [];
    const standard = [];
    pages.forEach((p) => {
      // log title and description
      if (p.title?.toLowerCase().includes('how 12 big')) {
        mainFeature = p;
      } else if (p.title?.toLowerCase().includes('launch') || p.articleDescription?.toLowerCase().includes('update')) {
        productUpdates.push(p);
      } else if (['Nick Fogle', 'Rob Moore'].includes(p.author) && featured.length < 3) {
        featured.push(p);
      } else {
        standard.push(p);
      }
    });
    return {
      pages: standard,
      featured,
      productUpdates,
      mainFeature,
    };
  },
  mounted() {
    if (window.hbspt) {
      window.hbspt.forms.create({
        region: 'na1',
        portalId: '21117315',
        formId: '0bae1bc8-921e-4b00-b9d4-0d7c97221fcc',
        target: '#embedded-form-main',
      });
    }
  },
  head() {
    return {
      title: meta.title,
      meta: [
        {
          hid: 'description',
          name: 'description',
          content: meta.description,
        },
        // Open Graph
        { hid: 'og:image', property: 'og:image', content: meta.image },
        { hid: 'og:title', property: 'og:title', content: meta.title },
        { hid: 'og:type', property: 'og:type', content: 'website' },
        { hid: 'og:url', property: 'og:url', content: `https://churnkey.co/blog/` },
        {
          hid: 'og:description',
          property: 'og:description',
          content: meta.description,
        },
        // Twitter Card
        { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
        { hid: 'twitter:title', name: 'twitter:title', content: meta.title },
        { hid: 'twitter:description', name: 'twitter:description', content: meta.description },
        { hid: 'twitter:image', name: 'twitter:image', content: meta.image },
      ],
    };
  },
};
</script>
