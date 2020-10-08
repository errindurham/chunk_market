<template>
  <div>
    <section class="py-8">
      <h1 class="text-6xl text-center font-bold text-black">Pricing</h1>
      <div class="container max-w-screen-lg">
        <p class="text-center mt-2 text-6xl leading-snug font-semibold">
          🤔&nbsp;👩🏻‍🚀
        </p>
        <p class="tracking-tight mt-2 pb-8 text-2xl font-semibold text-brand-brown text-center">
          We built Churnkey for our existing SaaS businesses, so we know what <i>we</i> would pay for it. But join our
          wait list for an opportunity to help us craft the perfect product and pricing.
        </p>
      </div>
      <div class="text-center">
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
