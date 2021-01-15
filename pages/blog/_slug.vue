<template>
  <div class="relative py-16 bg-white overflow-hidden">
    <div class="relative px-4 sm:px-6 lg:px-8">
      <div class="text-lg max-w-prose mx-auto mb-6">
        <h1
          class="mt-2 mb-4 text-3xl text-center leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl sm:leading-10"
        >
          {{ page.title || 'title' }}
        </h1>
        <p class="text-xl text-gray-500 leading-8 text-center">
          {{ page.description }}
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
      </div>
      <nuxt-content :document="page" class="prose prose-lg text-gray-700 mx-auto mt-12" />
    </div>
    <section class="pt-8">
      <div class="container max-w-screen-lg">
        <div class="bg-brand-sand font-semibold rounded-lg p-8">
          <p class="text-2xl md:text-3xl mt-4 text-brand-brown leading-snug">
            <span class="text-brand-black">Build a bigger SaaS business with ChurnKey.</span>
            Get on the wait list for early access. Launching with Stripe support soon.
          </p>
          <div class="my-8">
            <typeform-sign-up />
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { timeFormat } from 'd3';
import TypeformSignUp from '@/components/UI/TypeformSignUp.vue';
import AuthorAvatar from '@/components/UI/AuthorAvatar.vue';

const formatDate = timeFormat('%B %d, %Y');

export default {
  components: {
    TypeformSignUp,
    AuthorAvatar,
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
    return {
      page,
    };
  },
  head() {
    const imageSrc = `https://churnkey.co${this.page.seoImage || this.page.featureImage}`;
    return {
      title: this.page.title,
      meta: [
        { hid: 'description', name: 'description', content: this.page.description },
        { hid: 'author', property: 'author', content: this.page.author },
        // Open Graph
        { hid: 'og:title', property: 'og:title', content: this.page.seoTitle || this.page.title },
        { hid: 'og:image', property: 'og:image', content: imageSrc },
        { hid: 'og:type', property: 'og:type', content: 'article' },
        { hid: 'og:url', property: 'og:url', content: `https://churnkey.co/blog/${this.page.slug}/` },
        {
          hid: 'og:description',
          property: 'og:description',
          content: this.page.seoDescription || this.page.description,
        },
        // Twitter Card
        { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
        { hid: 'twitter:title', name: 'twitter:title', content: this.page.seoTitle || this.page.title },
        {
          hid: 'twitter:description',
          name: 'twitter:description',
          content: this.page.seoDescription || this.page.description,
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
