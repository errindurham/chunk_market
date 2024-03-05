<template>
  <div>
  <template>

  <main class="lg:relative bg-[#FCF7F3] max-w-6xl mx-auto md:pt-20 pt-8 pb-8 md:rounded-3xl md:mt-20">
    <section>
      <div class="container max-w-screen-xl md:mb-10 lg:px-20">
        <nuxt-img placeholder class="mb-12 w-12 inline-block" src="/images/samples/logo-badge.svg" alt="Churnkey" />
          <nuxt-img placeholder class="mb-12 inline-block ml-6 w-3" src="/images/reports/retention-2024/x.svg"  alt="and" />
          <nuxt-img placeholder class="mb-12 ml-6 w-32 md:w-48 inline-block" src="/images/reports/retention-2024/saas.group.svg" alt="saas.group" />
          <nuxt-img placeholder class="mb-12 inline-block ml-6 w-3" src="/images/reports/retention-2024/x.svg"  alt="and" />
          <nuxt-img placeholder class="mb-12 ml-6 w-32 md:w-48 inline-block" src="/images/reports/retention-2024/usersnap.svg" alt="Usersnap" />
          <br/>
        <h2 class="text-3xl md:text-5xl font-semibold text-brand-black my-6 leading-snug">
          You're in! 🍾
        </h2>
        <p class="text-xl md:text-2xl mt-4 md:mt-6 mb-6 md:mb-12 font-medium text-brand-brown">
          We're excited to show you what we've discovered. In the meantime, go ahead and add our live AMA to your calendar.
        </p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-2">
          <div>
            <div class="mt-2 rounded-md shadow">
              <a title="Add to Calendar" class="w-full cursor-pointer flex items-center justify-center px-8 py-3 border border-transparent text-base font-semibold rounded-md text-white bg-brand-blue md:py-4 md:text-lg md:px-10" data-id="KF20322568" href="https://www.addevent.com/event/KF20322568" target="_blank">
                Add to Calendar
                <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs"/></span>
              </a> 
              <script type="text/javascript" src="https://cdn.addevent.com/libs/atc/1.6.1/atc.min.js" async defer></script>
            </div>
          </div>
          <div>
            <div>
            <div class="mt-2 rounded-md shadow">
              <a
              href="https://www.linkedin.com/events/7166726549520547841" target="blank"
                class="w-full cursor-pointer flex items-center justify-center px-8 py-3 border border-transparent text-base font-semibold rounded-md text-white bg-brand-blue md:py-4 md:text-lg md:px-10"
              >
                RSVP for Event
                <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs"/></span>
              </a>
            </div>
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
  title: `Thanks for joining! | Churnkey`,
  description: 'See you on March 6, 2024 at 8AM Pacific time.',
  image: 'https://churnkey.co/img/retention-24-og.jpg',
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
