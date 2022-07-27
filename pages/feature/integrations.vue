<template>
  <div>
    <div class="bg-brand-sand relative">
      <!-- Feature navigation -->
      <div class="hidden md:block">
        <nuxt-link
          to="/feature/managed-accounts"
          class="bg-brand-dark-sand text-brand-brown absolute top-40 left-0 p-4 rounded-r-lg"
        >
          <font-awesome-icon :icon="['fas', 'arrow-left']" class="mr-1" />
          Prev
        </nuxt-link>

        <nuxt-link
          to="/feature/customer-segmentation"
          class="bg-brand-dark-sand text-brand-brown absolute top-40 right-0 p-4 rounded-l-lg"
        >
          Next
          <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-1" />
        </nuxt-link>
      </div>

      <!-- Hero Content -->
      <div class="pt-12 sm:pt-16 lg:pt-20 pb-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center">
            <p class="text-xl text-brand-red font-semibold">
              Integrations
            </p>

            <h2 class="font-bold text-3xl text-brand-black sm:text-4xl lg:text-5xl">
              We play nice with your retention ecosystem.
            </h2>

            <p class="mt-4 mb-8 text-2xl text-brand-brown max-w-xl mx-auto font-medium">
              Churnkey integrates with a number of billing and CRM tools. Don't see what you need?
              <a class="text-brand-blue" @click="scheduleCall">Let's talk</a>.
            </p>

            <a href="https://app.churnkey.co/register">
              <ck-button size="lg" class="max-w-full text-center text-xl font-semibold">
                Keep More Customers &nbsp;
                <span class="animate-arrow">
                  <font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
                </span>
              </ck-button>
            </a>
          </div>
        </div>
      </div>

      <!-- Video / Screenshot 
      <div class="mt-8 bg-white sm:mt-12">
        <div class="relative">
          <div class="absolute inset-0 h-1/2 bg-brand-sand"></div>
          <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="max-w-lg mx-auto rounded-lg overflow-hidden lg:max-w-none lg:flex justify-center">
              <img :src="require(`~/assets/images/samples/features/feature-dynamic-offers.svg`)" />
            </div>
          </div>
        </div>
      </div>
      -->
    </div>

    <!-- Integrations Grid -->
    <!-- This example requires Tailwind CSS v2.0+ -->
    <div class="container max-w-screen-xl mt-8 mb-16 lg:px-36">
      <div class="py-12 bg-white">
        <h2 class="sr-only">A better way to send money.</h2>
        <dl class="space-y-10 lg:space-y-0 lg:grid lg:grid-cols-2 lg:gap-10">
          <div>
            <dt>
              <div class="flex items-center justify-center h-10 w-28 -ml-3 rounded-md text-white">
                <div class="h-12 w-32">
                  <img :src="require(`~/assets/images/integrations/stripe-slate.svg`)" />
                </div>
              </div>
            </dt>
            <dd class="mt-4 text-xl text-brand-brown">
              Connect Churnkey to Stripe in a few clicks and you'll see immediate improvement to your voluntary churn
              numbers. Churnkey manages subscriptions and pauses on your behalf while unlocking deep churn and
              cancellation analytics.
              <a href="https://stripe.com/partners/churnkey--llc" target="blank">
                <img
                  class="inline h-10 mt-4"
                  :src="require(`~/assets/images/brand/badge-stripe-verified.svg`)"
                  alt="Churnkey is a stripe verified partner"
                />
              </a>
            </dd>
          </div>
          <div>
            <dt>
              <div class="flex items-center justify-center h-12 w-32 -ml-1 rounded-md text-white">
                <div class="h-12 w-32">
                  <img :src="require(`~/assets/images/integrations/chargebee.svg`)" />
                </div>
              </div>
            </dt>
            <dd class="mt-4 text-xl text-brand-brown">
              CHARGEBEE
              <div class="block">
                <a
                  href="https://docs.billflow.io/no-code-integrations/churnkey"
                  class="inline-block mt-4 py-3 px-6 text-white bg-brand-blue hover:bg-opacity-90 shadow-md text-sm font-semibold rounded-lg"
                  target="blank"
                >
                  Learn More <span class="animate-arrow">→</span>
                </a>
              </div>
            </dd>
          </div>
          <div>
            <dt>
              <div class="flex items-center justify-center h-12 w-32 -ml-1 rounded-md text-white">
                <div class="h-12 w-auto">
                  <img :src="require(`~/assets/images/integrations/braintree.svg`)" />
                </div>
              </div>
            </dt>
            <dd class="mt-4 text-xl text-brand-brown">
              BRAINTREE
              <div class="block">
                <a
                  href="https://docs.billflow.io/no-code-integrations/churnkey"
                  class="inline-block mt-4 py-3 px-6 text-white bg-brand-blue hover:bg-opacity-90 shadow-md text-sm font-semibold rounded-lg"
                  target="blank"
                >
                  Learn More <span class="animate-arrow">→</span>
                </a>
              </div>
            </dd>
          </div>
          <div>
            <dt>
              <div class="flex items-center justify-center h-12 w-32 -ml-1 rounded-md text-white">
                <div class="h-12 w-32">
                  <img :src="require(`~/assets/images/integrations/paddle.svg`)" />
                </div>
              </div>
            </dt>
            <dd class="mt-4 text-xl text-brand-brown">
              PADDLE
              <div class="block">
                <a
                  href="https://docs.billflow.io/no-code-integrations/churnkey"
                  class="inline-block mt-4 py-3 px-6 text-white bg-brand-blue hover:bg-opacity-90 shadow-md text-sm font-semibold rounded-lg"
                  target="blank"
                >
                  Learn More <span class="animate-arrow">→</span>
                </a>
              </div>
            </dd>
          </div>
          <div>
            <dt>
              <div class="flex items-center justify-center h-12 w-32 -ml-3 rounded-md text-white">
                <div class="h-12 w-32">
                  <img :src="require(`~/assets/images/integrations/slack.svg`)" />
                </div>
              </div>
            </dt>
            <dd class="mt-4 text-xl text-brand-brown">
              Keep your finger on the pulse of your customer base with real-time Slack alerts. Worried about a longtime
              customer’s happiness? Launch a new pricing plan and want to see who’s thinking about leaving? Get
              real-time alerts for every cancellation attempt, every offer taken, every pause.
            </dd>
          </div>
          <div>
            <dt>
              <div class="flex items-center justify-center h-12 w-24 -ml-1 rounded-md text-white">
                <div class="h-10 w-30">
                  <img :src="require(`~/assets/images/integrations/ck-api.svg`)" />
                </div>
              </div>
            </dt>
            <dd class="mt-4 text-xl text-brand-brown">
              Build custom integrations on top of Churnkey's secure, real-time infrastructure. Plug into any app that
              accepts HTTPS POST requests. Attach rich cancel session data to CRM records, support hubs, data
              warehouses, and more.
              <div class="block">
                <a
                  href="https://docs.churnkey.co/webhooks"
                  class="inline-block mt-4 py-3 px-6 text-white bg-brand-blue hover:bg-opacity-90 shadow-md text-sm font-semibold rounded-lg"
                >
                  Learn More <span class="animate-arrow">→</span>
                </a>
              </div>
            </dd>
          </div>
        </dl>
      </div>
    </div>

    <!-- Testimonial -->
    <section>
      <Testimonial :image="require(`~/assets/images/people/impeccable-investor-headshot.jpg`)">
        Over the last 45 days, I've been able to lower churn by over 40% thanks to Churnkey's cancellation survey and
        win-back offers. As a super busy CEO, I love how simple Churnkey makes it to integrate, manage, and track. I'm
        just surprised my churn has dropped that fast.

        <template v-slot:author>
          Austin Bouley, <br />
          CEO of Impeccable Investor
        </template>
      </Testimonial>
    </section>

    <div class="container text-center">
      <img class="inline mt-4 mb-12" :src="require(`~/assets/images/brand/squiggle.svg`)" />
    </div>

    <div class="container max-w-screen-xl mt-8 mb-16 lg:px-36 text-center">
      <p class="text-3xl md:text-4xl font-semibold mb-12">
        All the things you can do with Churnkey...
      </p>

      <Features />
    </div>

    <section class="mt-8 pb-16">
      <call-to-action></call-to-action>
    </section>
  </div>
</template>

<script>
import CallToAction from '@/components/UI/CallToAction.vue';
import Features from '@/components/UI/Features.vue';

const meta = {
  title: `Integrations | Churnkey`,
  description: 'We play nice with your retention ecosystem.',
  image: 'https://churnkey.co/img/og-image-22.jpg',
};

export default {
  name: 'ExampleProduct',
  components: {
    CallToAction,
    Features,
  },
  data() {
    return {
      activeFaq: [],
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
