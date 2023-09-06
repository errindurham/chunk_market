<template>
  <div>
    <!-- Transition & Overview -->
    <div class="container max-w-screen-xl md:visible text-center mt-16">
      <h2 class="md:text-5xl text-3xl font-semibold text-center text-brand-black">
        Everything we can teach for <span class="text-brand-green">customer-obsessed teams</span> to improve retention.
      </h2>
      <div class="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
        <dl class="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
          <div class="flex flex-col text-left">
            <dt class="text-base font-semibold leading-">
              <div class="mb-6 flex h-10 w-10 rounded-lg">
                <img :src="require(`~/assets/images/brand/resources-resources.svg`)" />
              </div>
              Resources
            </dt>
            <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
              <p class="flex-auto">
                Deep dives and guides. All free. We're here to teach you how to build successful subscription businesses, maximize retention, and make your customers happier.
              </p>
              <p class="mt-6">
                <a href="/resources/" class="text-base font-semibold leading-7 text-indigo-600"
                  >Learn more <span aria-hidden="true">→</span></a
                >
              </p>
            </dd>
          </div>
          <div class="flex flex-col text-left">
            <dt class="text-base font-semibold leading-7 text-brand-black">
              <div class="mb-6 flex h-10 w-10 rounded-lg">
                <img :src="require(`~/assets/images/brand/resources-blog.svg`)" />
              </div>
              Churnkey Blog
            </dt>
            <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
              <p class="flex-auto">
                Our insights on the subscription economy and Churnkey product updates. You'll also find tips for working smarter and building better businesses.
              </p>
              <p class="mt-6">
                <a href="/blog/" class="text-base font-semibold leading-7 text-indigo-600"
                  >Learn more <span aria-hidden="true">→</span></a
                >
              </p>
            </dd>
          </div>
          <div class="flex flex-col text-left">
            <dt class="text-base font-semibold leading-7 text-brand-black">
              <div class="mb-6 flex h-10 w-10 rounded-lg">
                <img :src="require(`~/assets/images/brand/resources-show-1.svg`)" />
              </div>
              Subscription Heroes
            </dt>
            <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
              <p class="flex-auto">
                Build a better subscription business with our show. Join us as we spotlight the heroes behind the world's most successful subscription businesses. 
              </p>
              <p class="mt-6">
                <a href="https://churnkey.co/subscription-heroes/" class="text-base font-semibold leading-7 text-indigo-600"
                  >Learn more <span aria-hidden="true">→</span></a
                >
              </p>
            </dd>
          </div>
          <div class="flex flex-col text-left">
            <dt class="text-base font-semibold leading-7 text-brand-black">
              <div class="mb-6 flex h-10 w-10 rounded-lg">
                <img :src="require(`~/assets/images/brand/resources-customers.svg`)" />
              </div>
              Customer Stories
            </dt>
            <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
              <p class="flex-auto">
                Get a sense for how Churnkey helps our customers by hearing directly from them. It's our job to help our customers be successful at every stage of their journey.
              </p>
              <p class="mt-6">
                <a href="/case-studies/" class="text-base font-semibold leading-7 text-indigo-600"
                  >Learn more <span aria-hidden="true">→</span></a
                >
              </p>
            </dd>
          </div>
          <div class="flex flex-col text-left">
            <dt class="text-base font-semibold leading-7 text-brand-black">
              <div class="mb-6 flex h-10 w-10 rounded-lg">
                <img :src="require(`~/assets/images/brand/resources-docs.svg`)" />
              </div>
              Developer Docs
            </dt>
            <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
              <p class="flex-auto">
                The complete reference kit for Churnkey. Get details for integrating our products into your apps. See the latest product updates and get details for integrating with your billing provider.
              </p>
              <p class="mt-6">
                <a href="https://docs.churnkey.co/" class="text-base font-semibold leading-7 text-indigo-600"
                  >Learn more <span aria-hidden="true">→</span></a
                >
              </p>
            </dd>
          </div>
          <div class="flex flex-col text-left">
            <dt class="text-base font-semibold leading-7 text-brand-black">
              <div class="mb-6 flex h-10 w-10 rounded-lg">
                <img :src="require(`~/assets/images/brand/resources-how-it-works.svg`)" />
              </div>
              How Churnkey Works
            </dt>
            <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
              <p class="flex-auto">
                A clean overview of our product platform. Learn more about what we can do for your business. And if you're interested, you can schedule a brief call with us.
              </p>
              <p class="mt-6">
                <a href="/how-it-works/" class="text-base font-semibold leading-7 text-indigo-600"
                  >Learn more <span aria-hidden="true">→</span></a
                >
              </p>
            </dd>
          </div>
          <div class="flex flex-col text-left">
            <dt class="text-base font-semibold leading-7 text-brand-black">
              <div class="mb-6 flex h-10 w-10 rounded-lg">
                <img :src="require(`~/assets/images/brand/resources-press.svg`)" />
              </div>
              Press Appearances
            </dt>
            <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
              <p class="flex-auto">
                If you're so inclined, you can listen to us drone on about our company, subscriptions, SaaS, retention, and starting companies. 
              </p>
              <p class="mt-6">
                <a href="/press/" class="text-base font-semibold leading-7 text-indigo-600"
                  >Learn more <span aria-hidden="true">→</span></a
                >
              </p>
            </dd>
          </div>
        </dl>
      </div>
    </div>

    <!-- Testimonial -->
    <section>
      <Testimonial image="/images/people/impeccable-investor-headshot.jpg">
        Over the last 45 days, I've been able to lower churn by over 40% thanks to Churnkey's cancellation survey and
        win-back offers. As a super busy CEO, I love how simple Churnkey makes it to integrate, manage, and track. I'm
        just surprised my churn has dropped that fast.

        <template v-slot:author>
          Austin Bouley
        </template>
        <template v-slot:title>
          CEO of Impeccable Investor
        </template>
      </Testimonial>
    </section>

    <section class="mt-0 pb-16">
      <call-to-action></call-to-action>
    </section>
  </div>
</template>

<script>
import CallToAction from '@/components/UI/CallToAction.vue';
import Features from '@/components/UI/Features.vue';
import Testimonial from '@/components/UI/Testimonial.vue';

const meta = {
  title: `Resources Hub | Churnkey`,
  description: 'Everything we can teach for customer-obsessed teams to improve subscriber retention.',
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
    scheduleCall() {
      // eslint-disable-next-line no-undef
      SavvyCal('open', { link: 'churnkey-team/product-demo', metadata: { page: window.location.pathname }, theme: 'os' });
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
