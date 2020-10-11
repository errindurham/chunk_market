<template>
  <div class="relative bg-gray-50 pt-12 pb-20 px-4 sm:px-6 lg:pt-16 lg:pb-28 lg:px-8">
    <div class="absolute inset-0">
      <div class="bg-white h-1/3 sm:h-2/3"></div>
    </div>
    <div class="relative max-w-7xl mx-auto">
      <div class="text-center">
        <h2
          class="text-4xl lg:text-5xl leading-9 tracking-tight font-extrabold text-gray-900 sm:text-4xl sm:leading-10"
        >
          Blog
        </h2>
        <p class="mt-3 max-w-2xl mx-auto text-xl leading-7 text-gray-500 sm:mt-4">
          Collecting the latest and greatest thoughts around SaaS customer retention.
        </p>
      </div>
      <div class="mt-12 grid gap-10 max-w-lg mx-auto xl:grid-cols-3 xl:max-w-none xl:px-16">
        <div v-for="page in pages" :key="page.name" class="flex flex-col rounded-lg shadow-lg overflow-hidden">
          <div class="flex-shrink-0">
            <nuxt-link :to="`/blog/${page.slug}`" class="text-gray-800">
              <img class="h-64 w-full object-cover" :src="page.featureImage" alt="" />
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
                  {{ page.description }}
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
    </div>
    <section class="mt-16">
      <div class="container max-w-screen-lg">
        <div class="bg-brand-sand font-semibold rounded-lg p-8">
          <p class="text-2xl md:text-3xl mt-4 text-brand-brown leading-snug">
            <span class="text-brand-black">Build a bigger SaaS business with ChurnKey.</span>
            Get on the wait list for early access. Launching with Stripe support soon.
          </p>
          <div class="my-8">
            <waitlist-sign-up />
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { timeFormat } from 'd3';
import WaitlistSignUp from '@/components/UI/WaitlistSignUp.vue';
import AuthorAvatar from '@/components/UI/AuthorAvatar.vue';

const formatDate = timeFormat('%B %d, %Y');

const meta = {
  title: `ChurnKey | Blog.`,
  description: 'The latest and greatest strategies for SaaS companies to reduce churn.',
  image: 'https://churnkey.co/img/og-image.jpg',
};

export default {
  name: 'Blog',
  components: {
    WaitlistSignUp,
    AuthorAvatar,
  },
  async asyncData({ $content, error }) {
    const pages = await $content('blog')
      // .only(['title', 'description', 'slug'])
      .sortBy('date', 'desc')
      .where({
        public: true,
      })
      .fetch()
      .catch((err) => {
        console.log(err);
        // error({ statusCode: 404, message: 'Page not found' })
      });
    pages.forEach((p) => {
      console.log(p);
      p.formattedDate = formatDate(new Date(p.date));
    });
    return {
      pages,
    };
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
