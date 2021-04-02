<template>
  <div>
    <!-- Hero -->
    <section class="mb-20">
      <RevenueProjection />
    </section>
    <section class="px-12 md:px-24 lg:px-36 xl:px-80 ">
      <p class="text-3xl md:text-4xl tracking-tight font-semibold text-brand-black my-5 leading-tight xl:px-40">
        Scene-setting the copy that can be accented, just like the landing page. Describe the pain, set it up, make it
        feel really compelling, <span class="text-brand-green">then set up the fix</span>.
      </p>
      <div class="flex justify-center my-12"><WaitListSignUp /></div>
    </section>
    <!-- Testimonial -->
    <section class="tracking-tight">
      <Testimonial :image="require(`~/assets/images/people/impeccable-investor-headshot.jpg`)">
        <p>
          Over the last 45 days, I've been able to lower churn by over 40% thanks to Churnkey's cancellation survey and
          win-back offers. As a super busy CEO, I love how simple Churnkey makes it to integrate, manage, and track. I'm
          just surprised my churn has dropped that fast.
        </p>
        <template v-slot:author>
          Austin Bouley,<br />
          CEO of Impeccable Investor
        </template>
      </Testimonial>
      <div class="container text-center">
        <img class="inline mt-4 mb-20" :src="require(`~/assets/images/brand/squiggle.svg`)" />
      </div>
    </section>

    <!-- Main content -->
    <section class="tracking-tight text-center mb-40">
      <div class="container max-w-screen-xl mb-20 lg:px-36">
        <p class="text-4xl font-semibold">
          All the things you can do with Churnkey...
        </p>
      </div>

      <Features />
    </section>

    <section class="pb-16">
      <call-to-action></call-to-action>
    </section>
  </div>
</template>

<script>
import IconCard from '@/components/UI/IconCard.vue';
import CallToAction from '@/components/UI/CallToAction.vue';
import LogoDivider from '@/components/UI/LogoDivider.vue';
import RevenueProjection from '@/components/UI/RevenueProjection.vue';
import WaitListSignUp from '@/components/UI/WaitlistSignUp.vue';
import Testimonial from '@/components/UI/Testimonial.vue';
import Features from '@/components/UI/Features.vue';

const meta = {
  title: `Churnkey | Unlock your company’s revenue potential.`,
  description: `Churnkey handles the heavy lifting for your SaaS's offboarding experience. One line of code cuts churn in minutes thanks to dynamic deals, session recording, insights and more. Book a demo or try it free.`,
  image: 'https://churnkey.co/img/og-image.jpg',
};

export default {
  name: 'Home',
  components: {
    IconCard,
    LogoDivider,
    RevenueProjection,
    CallToAction,
    WaitListSignUp,
    Testimonial,
    Features,
  },
  data() {
    return {
      email: '',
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
