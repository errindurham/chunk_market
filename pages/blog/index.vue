<template>
  <div class="root">
    <section class="section has-small-padding-bottom">
      <h1 class="is-size-1 has-text-centered has-text-weight-bold has-text-black has-letter-spacing-1">Our Blog</h1>
      <!-- <div class="divider"></div> -->
      <p class="has-text-grey-dark has-text-centered has-small-margin-top">
        The best and latest thoughts on customer retention.
      </p>
      <br />
      <div class="container narrowish-container">
        <div v-for="page in pages" :key="page.slug" class="has-large-margin-vertical">
          <nuxt-link :to="`/blog/${page.slug}`" class="has-text-grey-darker">
            <div class="has-small-padding-vertical">
              <div :class="['columns', 'is-vcentered']">
                <div v-if="page.featureImage" class="column is-5">
                  <img :src="page.featureImage" style="width:100%; height: auto;" />
                </div>
                <div class="column">
                  <span class="is-size-6-7 has-text-grey-light">{{ page.formattedDate }}</span>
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
const formatDate = timeFormat('%d %b %Y');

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
};
</script>
