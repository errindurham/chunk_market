<template>
  <div class="root">
    <section class="section has-small-padding-bottom">
      <h1 class="is-size-1 has-text-centered has-text-weight-bold has-text-black has-letter-spacing-1">Our Blog</h1>
      <!-- <div class="divider"></div> -->
      <p class="has-text-grey-dark has-text-centered has-small-margin-top">
        Collecting the latest and greatest thoughts around SaaS customer retention.
      </p>
      <br />
      <div class="container narrowish-container">
        <div v-for="page in pages" :key="page.slug" class="has-large-margin-vertical">
          <nuxt-link :to="`/blog/${page.slug}`" class="has-text-grey-darker">
            <div class="has-large-padding-vertical">
              <div :class="['columns']">
                <div v-if="page.featureImage" class="column is-5">
                  <img :src="page.featureImage" style="width:100%; height: auto;" />
                </div>
                <div class="column">
                  <span class="is-size-6-7 has-text-grey-light">{{ page.formattedDate }} </span>
                  <span class="is-size-6-7 has-text-grey-light">
                    by <b>{{ page.author }}</b></span
                  >
                  <p>
                    <span class="has-text-weight-bold is-size-3 has-letter-spacing-1">
                      {{ page.title }}
                    </span>
                  </p>
                  <p class="has-small-margin-top is-size-5 has-text-weight-normal has-text-brown">
                    {{ page.description }}
                  </p>
                </div>
              </div>
            </div>
          </nuxt-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { timeFormat } from 'd3';
const formatDate = timeFormat('%B %d, %Y');

const meta = {
  title: `ChurnKey | Blog.`,
  description: 'The latest and greatest strategies for SaaS companies to reduce churn.',
  image: 'https://churnkey.co/img/og-image.jpg',
};

export default {
  name: 'Blog',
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
