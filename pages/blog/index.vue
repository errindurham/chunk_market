<template>
  <div class="root">
    <section class="section">
      <h1 class="is-size-1 has-text-centered has-text-weight-bold">Our Blog</h1>
      <!-- <div class="divider"></div> -->
      <p class="has-text-grey-dark has-text-centered has-small-margin-top">
        The best and latest thoughts on customer retention.
      </p>
      <br />
      <div class="container narrow-container">
        <div v-for="page in pages" :key="page.slug" class="has-large-margin-top page">
          <el-card
            shadow="hover"
            :style="{ 'border-radius': '16px' }"
            class="has-diffused-shadow has-large-padding-horizontal has-large-padding-vertical"
          >
            <span class="is-size-6-7 has-text-grey-light">{{ page.formattedDate }}</span>
            <nuxt-link :to="`/blog/${page.slug}`" class="has-text-grey-darker">
              <p>
                <span class="has-text-weight-bold is-size-4">
                  {{ page.title }}
                </span>
              </p>
            </nuxt-link>
            <p class="has-small-margin-top is-size-6-7 tip ghost description">
              {{ page.description }}
            </p>
          </el-card>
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

<style lang="scss" scoped>
.description {
  line-height: 1.6em;
}

.page .description {
  background-color: #fffd8291;
  border-left: 5px solid #ebc82d;
  color: #464717;
}
</style>
