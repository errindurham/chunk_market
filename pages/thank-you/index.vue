<template>
  <div>
  <template>

  <main class="lg:relative bg-[#FCF7F3] max-w-6xl mx-auto md:pt-20 pt-8 pb-8 md:rounded-3xl md:mt-20">
    <section>
      <div class="container max-w-screen-xl md:mb-10 lg:px-20">
        <nuxt-img placeholder class="mb-12 w-12 inline-block" src="/images/samples/logo-badge.svg" alt="Churnkey" />
        <h2 class="text-3xl md:text-5xl font-semibold text-brand-black my-6 leading-snug">
          Great, your meeting is scheduled.
        </h2>
        <p class="text-xl md:text-2xl md:mt-6 mb-6 font-medium text-brand-brown">
          We're excited to meet with you and learn more about your business. If this is our first call together, could you take one quick action before the call if you haven't already? Simply create a free Churnkey account and integrate with your payment provider.
        </p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-2">
          <div>
            <div class="mt-2 rounded-md shadow">
              <a title="Share to LinkedIn" class="w-full cursor-pointer flex items-center justify-center px-8 py-3 border border-transparent text-base font-semibold rounded-md text-white bg-brand-blue md:py-4 md:text-lg md:px-10"  href="https://app.churnkey.co/register/">
                Create a Free Account
                <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs"/></span>
              </a> 
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

  </div>
  
</template>

<script>
import CallToAction from '@/components/UI/CallToAction.vue';
import Features from '@/components/UI/Features.vue';
import Testimonial from '@/components/UI/Testimonial.vue';

const meta = {
  title: `Thanks for booking a meeting with us | Churnkey`,
  description: 'See you soon.',
  image: 'https://churnkey.co/img/og-image-22.jpg',
};

export default {
  name: 'ExampleProduct',
  components: {
    CallToAction,
    Features,
    Testimonial,
  },
  data() {
    return {
      activeFaq: [],
    };
  },
  methods: {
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
