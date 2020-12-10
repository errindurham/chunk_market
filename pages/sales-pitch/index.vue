<template>
  <div>
    <div class="pb-16">
      <!-- heading -->
      <section class="pt-16 font-semibold tracking-tight">
        <div class="container max-w-screen-lg mx-auto">
          <p class="text-brand-red text-4xl md:text-4xl leading-snug">Our Sales Pitch</p>
          <p class="text-3xl md:text-3xl leading-snug mt-2">You had to see it some time, right?</p>
        </div>
      </section>
      <!-- Paragraph 1 -->
      <section class="pt-8 pb-4 tracking-tight">
        <div class="container max-w-screen-lg mx-auto">
          <p class="text-xl md:text-xl mt-5">
            Your SaaS business is always losing customers. Cancellations are constant. So you do everything you can to
            prevent churn: crafting custom cancellation flows, installing live chat widgets, hiring service reps,
            crafting win-back email campaigns. Yet cancellations keep happening, and they're happening more often.
          </p>
          <p class="text-base md:text-base mt-8">
            But what if you could save your customers before they cancelled? What if you could replace cobbled-together
            in-house solutions, implement industrial-grade offboarding used by the biggest players in SaaS with just a
            few lines of code? You would have a cancel flow designed to keep customers, keep them happy, and put
            precious resources into product and marketing.
          </p>
          <p class="text-base md:text-base mt-8">
            ChurnKey gets you there. Implement heavy-hitting, deeply-researched cancellation prevent flows with just a
            few clicks. Address high-value customers on the fly with targeted offers. Personalize every offboarding
            experience to keep as many active customers as possible and to understand why people are cancelling in the
            first place.
          </p>
        </div>
      </section>
      <!-- Paragraph 2 -->
      <section class="pt-8 pb-4 tracking-tight">
        <div class="container max-w-screen-lg mx-auto">
          <p class="text-3xl md:text-3xl font-semibold">In reality, we’re solving our own problem.</p>
          <p class="text-base md:text-base mt-8">
            Aliquam id imperdiet lorem, sit amet efficitur nulla. Suspendisse potenti. Vestibulum sit amet est ac velit
            rutrum varius. Pellentesque id ipsum mattis tortor feugiat dapibus. Sed sed arcu lobortis, iaculis magna
            quis, suscipit sapien. Integer eget nunc ante. In hac habitasse platea dictumst. Suspendisse elementum
            turpis id pharetra iaculis.
          </p>
          <p class="text-base md:text-base mt-8">
            Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Vivamus nibh tortor,
            efficitur ut porta non, feugiat iaculis nisi. Maecenas ante magna, pharetra a odio ut, commodo auctor lorem.
          </p>
        </div>
      </section>
      <!-- Paragraph 3 -->
      <section class="pt-8 pb-4 tracking-tight">
        <div class="container max-w-screen-lg mx-auto">
          <p class="text-3xl md:text-3xl font-semibold">But it’s really every SaaS founder’s problem.</p>
          <p class="text-base md:text-base mt-8">
            Aliquam id imperdiet lorem, sit amet efficitur nulla. Suspendisse potenti. Vestibulum sit amet est ac velit
            rutrum varius. Pellentesque id ipsum mattis tortor feugiat dapibus. Sed sed arcu lobortis, iaculis magna
            quis, suscipit sapien. Integer eget nunc ante. In hac habitasse platea dictumst. Suspendisse elementum
            turpis id pharetra iaculis.
          </p>
          <p class="text-base md:text-base mt-8">
            Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Vivamus nibh tortor,
            efficitur ut porta non, feugiat iaculis nisi. Maecenas ante magna, pharetra a odio ut, commodo auctor lorem.
          </p>
        </div>
      </section>
      <!-- Paragraph 4 -->
      <section class="pt-8 pb-4 tracking-tight">
        <div class="container max-w-screen-lg mx-auto">
          <p class="text-3xl md:text-3xl font-semibold">
            Our interests are your interests, and we’re interested in the long-term.
          </p>
          <p class="text-base md:text-base mt-8">
            Aliquam id imperdiet lorem, sit amet efficitur nulla. Suspendisse potenti. Vestibulum sit amet est ac velit
            rutrum varius. Pellentesque id ipsum mattis tortor feugiat dapibus. Sed sed arcu lobortis, iaculis magna
            quis, suscipit sapien. Integer eget nunc ante. In hac habitasse platea dictumst. Suspendisse elementum
            turpis id pharetra iaculis.
          </p>
          <p class="text-base md:text-base mt-8">
            Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Vivamus nibh tortor,
            efficitur ut porta non, feugiat iaculis nisi. Maecenas ante magna, pharetra a odio ut, commodo auctor lorem.
          </p>
        </div>
      </section>
      <!-- Paragraph 5 -->
      <section class="pt-8 pb-4 tracking-tight">
        <div class="container max-w-screen-lg mx-auto">
          <p class="text-3xl md:text-3xl font-semibold">
            How much bigger could your business be?
          </p>
          <p class="text-base md:text-base mt-8">
            Aliquam id imperdiet lorem, sit amet efficitur nulla. Suspendisse potenti. Vestibulum sit amet est ac velit
            rutrum varius. Pellentesque id ipsum mattis tortor feugiat dapibus. Sed sed arcu lobortis, iaculis magna
            quis, suscipit sapien. Integer eget nunc ante. In hac habitasse platea dictumst. Suspendisse elementum
            turpis id pharetra iaculis.
          </p>
          <p class="text-base md:text-base mt-8">
            Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Vivamus nibh tortor,
            efficitur ut porta non, feugiat iaculis nisi. Maecenas ante magna, pharetra a odio ut, commodo auctor lorem.
          </p>
        </div>
      </section>
    </div>
  </div>
</template>

<script>
const meta = {
  title: `ChurnKey | Pricing`,
  description:
    'We built ChurnKey for our existing SaaS businesses, so we know what we would pay for it. But join our waitlist for an opportunity to help us craft the perfect product & pricing.',
  image: 'https://churnkey.co/img/og-image.jpg',
};

export default {
  name: 'Pitch',
  components: {},
  data() {
    return {
      activeFaq: [],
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
