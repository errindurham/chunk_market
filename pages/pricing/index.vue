<template>
  <div>
    <section class="section">
      <h1 class="is-size-1 has-text-centered has-text-weight-bold has-text-black has-padding-top">Pricing</h1>
      <div class="container narrow-container">
        <p class="has-text-centered has-small-margin-top is-size-0 has-line-height-145 has-text-weight-semibold">
          🤔&nbsp;👩🏻‍🚀
        </p>
        <p
          class="has-letter-spacing-1 has-small-margin-top has-large-padding-bottom is-size-4 has-text-weight-semibold has-text-brown has-text-centered"
        >
          We built Churnkey for our existing SaaS businesses, so we know what <i>we</i> would pay for it. But join our wait list
          for an opportunity to help us craft the perfect product and pricing.
        </p>
      </div>
      <div class="has-text-centered">
        <waitlist-sign-up />
      </div>
    </section>
  </div>
</template>

<script>
import WaitlistSignUp from '@/components/UI/WaitlistSignUp.vue';

const meta = {
  title: `ChurnKey | Pricing.`,
  description:
    'We built Churnkey for our existing SaaS businesses so we know what we would pay for it. But join our waitlist for an opportunity to help us craft the perfect product & pricing.',
  image: 'https://churnkey.co/img/og-image.jpg',
};

export default {
  name: 'Pricing',
  components: {
    WaitlistSignUp,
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
