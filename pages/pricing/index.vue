<template>
  <div>
    <div class="pt-8 md:pt-12">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <h2 class="font-bold text-3xl text-brand-black sm:text-4xl lg:text-5xl">
            Pricing that fits.
          </h2>
          <p class="mt-3 text-lg md:text-2xl font-medium text-brand-brown max-w-3xl mx-auto">
            A single, flexible plan packed with every feature from the first day. <br />Free until you go live.
          </p>
        </div>
      </div>
    </div>
    <div class="container max-w-5xl mt-12">
      <div class="mx-auto pricing-slider">
        <el-slider
          v-model="mrr"
          :format-tooltip="formatTooltip"
          :min="minMrr"
          :max="maxMrr"
          :marks="sliderMarks"
          :step="1000"
          tooltip-class="pricing-slider-tooltip"
        ></el-slider>
      </div>
      <div class="mt-8">
        <div class="mx-auto text-center">
          <span class="text-3xl md:text-5xl font-bold text-brand-black">
            <span v-if="isCustomPrice">
              Contact Us
            </span>
            <span v-else> ${{ formattedEstimatedPrice }} </span>
          </span>
        </div>
        <div class="mx-auto text-center mt-1">
          <span class="text-lg md:text-xl font-medium text-brand-blue">
            <span v-if="isCustomPrice">
              to create a custom plan for you
            </span>
            <span v-else>
              per month based on
              <span class="font-bold"> {{ formattedRev }} </span>
              in monthly revenue
            </span>
          </span>
        </div>
      </div>
    </div>
    <div class="container max-w-3xl mt-10 md:mt-16">
      <div class="md:grid md:grid-cols-2">
        <nuxt-link to="/feature/cancel-flows" class="mb-8 flex justify-center group">
          <nuxt-img loading="lazy" placeholder src="/images/brand/nav-cancel-flows.svg" />
          <div class="w-56 ml-4">
            <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Personalized Cancel Flows</h4>
            <p class="text-brand-brown group-hover:text-brand-blue">Reduce voluntary churn</p>
          </div>
        </nuxt-link>

        <nuxt-link to="/feature/dunning" class="mb-8 flex justify-center  group">
          <nuxt-img loading="lazy" placeholder src="/images/brand/nav-recovery.svg" />
          <div class="w-56 ml-4">
            <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Failed Payment Recovery</h4>
            <p class="text-brand-brown group-hover:text-brand-blue">Dunning so good, it's free</p>
          </div>
        </nuxt-link>

        <nuxt-link to="/feature/cancellation-insights" class="mb-8 flex justify-center  group">
          <nuxt-img loading="lazy" placeholder src="/images/brand/nav-insights.svg" />
          <div class="w-56 ml-4">
            <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Powerful Metrics</h4>
            <p class="text-brand-brown group-hover:text-brand-blue">Data that speaks plainly</p>
          </div>
        </nuxt-link>

        <nuxt-link to="/feature/customer-insights-ai" class="mb-8 flex justify-center  group">
          <nuxt-img loading="lazy" placeholder src="/images/brand/nav-insight-ai.svg" />
          <div class="w-56 ml-4">
            <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Insights AI</h4>
            <p class="text-brand-brown group-hover:text-brand-blue">At-scale feedback extraction</p>
          </div>
        </nuxt-link>

        <nuxt-link to="/feature/managed-accounts" class="mb-8 flex justify-center  group">
          <nuxt-img loading="lazy" placeholder src="/images/brand/nav-managed.svg" />
          <div class="w-56 ml-4">
            <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Managed For You</h4>
            <p class="text-brand-brown group-hover:text-brand-blue">Peace-of-mind retention</p>
          </div>
        </nuxt-link>

        <nuxt-link to="/feature/integrations" class="mb-8 flex justify-center  group">
          <nuxt-img loading="lazy" placeholder src="/images/brand/nav-integrations.svg" />
          <div class="w-56 ml-4">
            <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Integrations</h4>
            <p class="text-brand-brown group-hover:text-brand-blue">Connect with tools you use</p>
          </div>
        </nuxt-link>
      </div>
    </div>
    <div class="container max-w-3xl mt-8 text-center justify-center">
      <div class="rounded-md shadow">
        <a
          href="https://app.churnkey.co/register"
          class="cursor-pointer w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-semibold rounded-md text-white bg-brand-blue hover:bg-brand-blue-700 md:py-4 md:text-lg md:px-10"
        >
          Reduce Churn Now
          <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" /> </span>
        </a>
      </div>

      <div class="mt-3 rounded-md shadow sm:mt-0 sm:ml-3 pointer">
        <a
          @click="scheduleCall"
          class="cursor-pointer w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-semibold rounded-md text-indigo-600 bg-white hover:bg-gray-50 md:py-4 md:text-lg md:px-10"
        >
          Talk With Us
          <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs"/></span>
        </a>
      </div>
    </div>
    <div class="container max-w-3xl text-center font-medium text-brand-brown md:text-lg md:mt-6 mt-8 leading-relaxed">
      Every month, we’ll calculate the lowest price based on monthly revenue as reported by Stripe. If you'd like to
      speak with us about custom plans,
      <a @click="scheduleCall" class="text-brand-blue font-semibold">let's talk </a> about our Enterprise-level options.
    </div>
    <section class="mt-8 md:mt-16">
      <div class="bg-brand-sand py-3 rounded-none md:rounded-2xl container max-w-5xl">
        <Testimonial image="/images/people/grant-headshot.png">
          No founder wants to think about failed payments or has the time to deal with them. Churnkey stepped up and did
          it for us — setting us up quickly and optimizing everything — so we could focus on what we love to do: ship
          fast and grow faster.

          <template v-slot:author>
            Grant Cooper
          </template>
          <template v-slot:title>
            Co-founder of Cometly
          </template>
        </Testimonial>
      </div>
    </section>
    <div class="container max-w-7xl pb-12 mt-8 md:mt-20 sm:pb-16 lg:pb-20">
      <h2 class="text-2xl text-brand-black font-bold mb-4 text-center">Q&#38;A</h2>
      <div class="mt-6">
        <div class="md:grid grid-cols-3 gap-8 gap-y-8 space-y-8 md:space-y-0">
          <div class="my-2">
            <p class="text-lg font-medium text-brand-black">
              What payment providers do you support?
            </p>

            <div class="text-base mt-4 text-gray-500 tracking-wide">
              Currently we support Stripe and will be rolling out support for Recurly, Chargebee, and others in the
              future. If you're using one of those, let us know. We can work with you to prioritize an integration.
            </div>
          </div>
          <div class="my-2">
            <p class="text-lg font-medium text-brand-black">
              Can I cancel at any time?
            </p>

            <div class="text-base mt-4 text-gray-500 tracking-wide">
              Correct. We don't lock you into a contract. You're in full control if you don't believe you're getting
              your money's worth.
            </div>
          </div>
          <div class="my-2">
            <p class="text-lg font-medium text-brand-black">
              Will you help me set it up?
            </p>

            <div class="text-base mt-4 text-gray-500 tracking-wide">
              Absolutely. We're quick to answer questions, and we'll even set up a call to walk you through the install.
              Many of our customers like us to be "on call" while they implement, even though a number of our customers
              have implemented Churnkey within 15-25 minutes.
            </div>
          </div>
          <div class="my-2">
            <p class="text-lg font-medium text-brand-black">
              Can I talk with you about Churnkey now?
            </p>
            <div class="text-base mt-4 text-gray-500 tracking-wide">
              Of course. Chat with us using the yellow button in the bottom right of this page.
            </div>
          </div>
          <div class="my-2">
            <p class="text-lg font-medium text-brand-black">
              What does it take to implement?
            </p>
            <div class="text-base mt-4 text-gray-500 tracking-wide">
              You can set Churnkey up in as little as 15 minutes (we've seen it happen). If you get fancier with
              segmentation or test environments, that adds a bit of overhead.
              <a class="text-brand-blue" href="https://docs.churnkey.co/installing-churnkey"
                >Check out our documentation</a
              >.
            </div>
          </div>
          <div class="my-2">
            <p class="text-lg font-medium text-brand-black">
              How do you calculate pricing?
            </p>
            <div class="text-base mt-4 text-gray-500 tracking-wide">
              At the end of every month, we calculate your monthly recurring revenue and bill you based on what Stripe
              reports.
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { format } from 'd3';
import Testimonial from '@/components/UI/Testimonial.vue';

const meta = {
  title: `Pricing | Churnkey`,
  description: `Churnkey handles the heavy lifting for your SaaS's offboarding experience. One line of code cuts churn in minutes thanks to dynamic deals, session recording, insights and more. Book a demo or try it free.`,
  image: 'https://churnkey.co/img/og-image-22.jpg',
};

const tiers = [
  { floorMrr: 0, ceilMrr: 30000, floorPrice: 95, ceilPrice: 170 },
  { floorMrr: 30000, ceilMrr: 100000, floorPrice: 265, ceilPrice: 405 },
  { floorMrr: 100000, ceilMrr: 1000000, floorPrice: 495, ceilPrice: 1995 },
  { floorMrr: 1000000, ceilMrr: null, floorPrice: 1995, ceilPrice: 1995 },
];

export default {
  name: 'Pricing',
  components: {
    Testimonial,
  },
  data() {
    return {
      minMrr: 0,
      maxMrr: 500000,
      mrr: 100000,
    };
  },
  computed: {
    isCustomPrice() {
      return this.mrr >= this.maxMrr;
    },
    sliderMarks() {
      return {};
      // return {
      //   [this.minMrr]: this.formatTooltip(this.minMrr),
      //   [this.maxMrr]: this.formatTooltip(this.maxMrr),
      // };
    },
    pricingTier() {
      return tiers.find((t) => this.mrr >= t.floorMrr && (!t.ceilMrr || this.mrr < t.ceilMrr));
    },
    estimatedPrice() {
      if (!this.mrr || !this.pricingTier) {
        return 95;
      }
      if (!this.pricingTier.ceilMrr) {
        return this.pricingTier.floorPrice;
      }
      const slope =
        (this.pricingTier.ceilPrice - this.pricingTier.floorPrice) /
        (this.pricingTier.ceilMrr - this.pricingTier.floorMrr);
      return this.pricingTier.floorPrice + (this.mrr - this.pricingTier.floorMrr) * slope;
    },
    formattedEstimatedPrice() {
      return `${format('(,.0f')(this.estimatedPrice)}`;
    },
    formattedRev() {
      return this.formatMoney(this.mrr);
    },
  },
  methods: {
    scheduleCall() {
      // eslint-disable-next-line no-undef
      SavvyCal('open', { link: 'churnkey-team/demo', metadata: { page: window.location.pathname }, theme: 'os' });
    },
    formatTooltip(value) {
      if (value < this.maxMrr) {
        return `${format('($,.0f')(value)} MRR`;
      }
      return `${format('($,.0f')(this.maxMrr)}+ MRR`;
    },
    formatMoney(value) {
      return `${format('($,.0f')(value)}`;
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

<style lang="scss">
.pricing-slider {
  .el-slider__runway {
    @apply bg-brand-sand;
    .el-slider__bar {
      @apply bg-brand-dark-sand;
    }
  }
  .el-slider__button-wrapper {
    .el-slider__button {
      @apply border-brand-brown;
      border-width: 6px;
      width: 40px;
      height: 40px;
    }
  }
}

.pricing-slider-tooltip.el-tooltip__popper.is-dark {
  @apply text-base;
  @apply font-medium;
  @apply px-4;
  @apply py-2;
  @apply bg-brand-brown;
  .popper__arrow:after {
    border-top-color: #6d6156;
  }
  .popper__arrow {
    border-top-color: #6d6156;
  }
}

.container.max-w-3xl.text-center.font-medium.text-brand-brown.mt-8 > a {
  cursor: pointer;
}
</style>
