<template>
  <div>
    <!-- Transition -->
    <div class="container max-w-screen-xl mt-20 md:visible text-center">
      <h2 class="md:text-5xl text-3xl font-semibold text-center text-brand-black">
        Press from around the universe.
      </h2>
    </div>

    <logo-divider />

    <section>
      <div class="container max-w-screen-7xl mt-18 mb-18 lg:px-40">
        <div class="grid grid-cols-1 gap-8 sm:grid-cols-2">
          <!-- Item-->
          <div class="flow-root rounded-2xl bg-brand-light-sand px-8 py-8">
            <iframe
              src="https://www.listennotes.com/podcasts/bootstrapped-stories/23-ways-to-reduce-saas-YWIah8XeBKP/embed/"
              height="170px"
              width="100%"
              style="width: 1px; min-width: 100%;"
              loading="lazy"
              frameborder="0"
              scrolling="no"
            ></iframe>
            <h3 class="text-lg font-brand-black font-semibold">Bootstrapped Stories</h3>
          </div>
          <!-- Item-->
          <div class="flow-root rounded-2xl bg-brand-light-sand px-8 py-8">
            <iframe
              src="https://www.listennotes.com/podcasts/startups-for-the/episode-601-bootstrapping-VpAR6N9-XT2/embed/"
              height="170px"
              width="100%"
              style="width: 1px; min-width: 100%;"
              loading="lazy"
              frameborder="0"
              scrolling="no"
            ></iframe>
            <h3 class="text-lg font-brand-black font-semibold">Startups for the Rest of Us</h3>
          </div>
          <!-- Item-->
          <div class="flow-root rounded-2xl bg-brand-light-sand px-8 py-8">
            <iframe
              src="https://www.listennotes.com/podcasts/the-exit-plan-with/sending-bitcoin-through-LRbJvUEHMhu/embed/"
              height="170px"
              width="100%"
              style="width: 1px; min-width: 100%;"
              loading="lazy"
              frameborder="0"
              scrolling="no"
            ></iframe>
            <h3 class="text-lg font-brand-black font-semibold">The Exit Plan with Andrew Howard</h3>
          </div>
          <!-- Item-->
          <div class="flow-root rounded-2xl bg-brand-light-sand px-8 py-8">
            <iframe
              src="https://www.listennotes.com/podcasts/indie-bites/bootstrapping-to-over-250k-lkXgGE2nwD5/embed/"
              height="170px"
              width="100%"
              style="width: 1px; min-width: 100%;"
              loading="lazy"
              frameborder="0"
              scrolling="no"
            ></iframe>
            <h3 class="text-lg font-brand-black font-semibold">Indie Bites</h3>
          </div>
          <!-- Item-->
          <div class="flow-root rounded-2xl bg-brand-light-sand px-8 py-8">
            <iframe
              src="https://www.listennotes.com/podcasts/intentional-growth/268-starting-scaling-selling-w8J4D3ob9XO/embed/"
              height="170px"
              width="100%"
              style="width: 1px; min-width: 100%;"
              loading="lazy"
              frameborder="0"
              scrolling="no"
            ></iframe>
            <h3 class="text-lg font-brand-black font-semibold">Intentional Growth</h3>
          </div>
          <!-- Item-->
          <div class="flow-root rounded-2xl bg-brand-light-sand px-8 py-8">
            <iframe
              src="https://www.listennotes.com/podcasts/fund-stuff/fund-stuff-ep-4-nick-fogle-f19qQRWJ2MS/embed/"
              height="170px"
              width="100%"
              style="width: 1px; min-width: 100%;"
              loading="lazy"
              frameborder="0"
              scrolling="no"
            ></iframe>
            <h3 class="text-lg font-brand-black font-semibold">Fund Stuff</h3>
          </div>
          <!-- Item-->
          <div class="flow-root rounded-2xl bg-brand-light-sand px-8 py-8">
            <iframe
              src="https://www.listennotes.com/podcasts/better-done-than/cancellation-experiences-Qe0C_fUEaIS/embed/"
              height="170px"
              width="100%"
              style="width: 1px; min-width: 100%;"
              loading="lazy"
              frameborder="0"
              scrolling="no"
            ></iframe>
            <h3 class="text-lg font-brand-black font-semibold">Better Done Than Perfect</h3>
          </div>
          <!-- Item-->
          <div class="flow-root rounded-2xl bg-brand-light-sand px-8 py-8">
            <iframe
              src="https://www.listennotes.com/podcasts/the-usual-saas/6-live-ama-baird-hall-nick-eFWEZtdjMa9/embed/"
              height="170px"
              width="100%"
              style="width: 1px; min-width: 100%;"
              loading="lazy"
              frameborder="0"
              scrolling="no"
            ></iframe>
            <h3 class="text-lg font-brand-black font-semibold">The Usual SaaS-pects with Ch Daniel</h3>
          </div>
          <!-- Item-->
          <div class="flow-root rounded-2xl bg-brand-light-sand px-8 py-8">
            <iframe
              src="https://www.listennotes.com/podcasts/vested-capital/ep3-baird-hall-co-founder-of-BeGi1XR8uxD/embed/"
              height="170px"
              width="100%"
              style="width: 1px; min-width: 100%;"
              loading="lazy"
              frameborder="0"
              scrolling="no"
            ></iframe>
            <h3 class="text-lg font-brand-black font-semibold">Vested Capital</h3>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonial -->
    <section class="">
      <Testimonial image="/images/people/grant-headshot.png">
        No founder wants to think about failed payments or has the time to deal with them. Churnkey stepped up and did
        it for us — setting us up quickly and optimizing everything — so we could focus on what we love to do: ship fast
        and grow faster.

        <template v-slot:author>
          Grant Cooper
        </template>
        <template v-slot:title>
          Co-founder of Cometly
        </template>
      </Testimonial>
    </section>

    <section class="pb-16">
      <call-to-action></call-to-action>
    </section>
  </div>
</template>

<script>
import CallToAction from '@/components/UI/CallToAction.vue';
import LogoDivider from '@/components/UI/LogoDivider.vue';
import Testimonial from '@/components/UI/Testimonial.vue';

const meta = {
  title: `Press & Podcast Appearances | Churnkey`,
  description: `Churnkey handles all of your subscription business' retention efforts. Cut churn in minutes thanks to personalized cancel flows, modern dunning, and AI-powered customer feedback analysis. Book a demo or try it free.`,
  image: 'https://churnkey.co/img/og-image-22.jpg',
};

export default {
  name: 'Home',
  components: {
    LogoDivider,
    CallToAction,
    Testimonial,
  },
  data() {
    return {
      email: '',
    };
  },
  methods: {
    scheduleCall() {
      // eslint-disable-next-line no-undef
      SavvyCal('open', { link: 'churnkey-team/demo', metadata: { page: window.location.pathname }, theme: 'os' });
    },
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
        { hid: 'og:url', property: 'og:url', content: `https://churnkey.co/` },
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
