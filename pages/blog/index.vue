<template>
  <div>
    <section class="py-16">
      <h1 class="text-5xl text-center font-bold text-brand-black">Our Blog</h1>
      <!-- <div class="divider"></div> -->
      <p class="text-brand-brown text-center mt-3">
        Collecting the latest and greatest thoughts around SaaS customer retention.
      </p>
      <br />
      <div class="container max-w-screen-lg">
        <div v-for="page in pages" :key="page.slug" class="my-8">
          <nuxt-link :to="`/blog/${page.slug}`" class="text-gray-800">
            <div class="py-8">
              <div class="grid grid-cols-12 gap-6">
                <div v-if="page.featureImage" class="col-span-12 md:col-span-6 pt-1">
                  <img :src="page.featureImage" class="w-full h-auto" />
                </div>
                <div class="col-span-12 md:col-span-6">
                  <div class="text-gray-600">
                    <span>{{ page.formattedDate }}</span>
                    <span>
                      by
                      <b>{{ page.author }}</b>
                    </span>
                  </div>
                  <p>
                    <span class="text-bold text-3xl has-text-weight-bold tracking-tight">{{ page.title }}</span>
                  </p>
                  <p class="mt-2 text-xl text-brand-brown">
                    {{ page.description }}
                  </p>
                </div>
              </div>
            </div>
          </nuxt-link>
        </div>
      </div>
    </section>
    <section class="pt-8">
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
