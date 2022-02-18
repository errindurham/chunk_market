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
    <div class="container max-w-2xl mt-10 md:mt-16">
      <div class="md:grid md:grid-cols-2">
        <nuxt-link to="/feature/cancellation-insights" class="mb-8 flex justify-center md:justify-end group">
          <img :src="require(`~/assets/images/brand/nav-insights.svg`)" />

          <div class="w-56 ml-4">
            <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Customer Insights</h4>
            <p class="text-brand-brown group-hover:text-brand-blue">Answers for cancels</p>
          </div>
        </nuxt-link>

        <nuxt-link to="/feature/customer-segmentation" class="mb-8 flex justify-center md:justify-start group">
          <img :src="require(`~/assets/images/brand/nav-segments.svg`)" />

          <div class="w-56 ml-4">
            <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Segments</h4>
            <p class="text-brand-brown group-hover:text-brand-blue">Craft unique experiences</p>
          </div>
        </nuxt-link>

        <nuxt-link to="/feature/dynamic-offers" class="mb-8 flex justify-center md:justify-end group">
          <img :src="require(`~/assets/images/brand/nav-offers.svg`)" />

          <div class="w-56 ml-4">
            <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Dynamic Offers</h4>
            <p class="text-brand-brown group-hover:text-brand-blue">Deals to prevent churn</p>
          </div>
        </nuxt-link>

        <nuxt-link to="/feature/session-recordings" class="mb-8 flex justify-center md:justify-start group">
          <img :src="require(`~/assets/images/brand/nav-recordings.svg`)" />

          <div class="w-56 ml-4">
            <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Session Recordings</h4>
            <p class="text-brand-brown group-hover:text-brand-blue">See how customers react</p>
          </div>
        </nuxt-link>

        <nuxt-link to="/feature/no-code-editor" class="mb-8 flex justify-center md:justify-end group">
          <img :src="require(`~/assets/images/brand/nav-no-code.svg`)" />

          <div class="w-56 ml-4">
            <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">No-Code Editing</h4>
            <p class="text-brand-brown group-hover:text-brand-blue">Ship changes, fast</p>
          </div>
        </nuxt-link>

        <nuxt-link to="/feature/subscription-pauses" class="mb-8 flex justify-center md:justify-start group">
          <img :src="require(`~/assets/images/brand/nav-pauses.svg`)" />

          <div class="w-56 ml-4">
            <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Subscription Pauses</h4>
            <p class="text-brand-brown group-hover:text-brand-blue">Empower your customers</p>
          </div>
        </nuxt-link>

        <nuxt-link to="/feature/webhooks" class="mb-8 flex justify-center md:justify-end group">
          <img :src="require(`~/assets/images/brand/nav-webhooks.svg`)" />

          <div class="w-56 ml-4">
            <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Webhooks</h4>
            <p class="text-brand-brown group-hover:text-brand-blue">Custom callbacks</p>
          </div>
        </nuxt-link>

        <nuxt-link to="/feature/integrations" class="mb-8 flex justify-center md:justify-start group">
          <img :src="require(`~/assets/images/brand/nav-integrations.svg`)" />

          <div class="w-56 ml-4">
            <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Integrations</h4>
            <p class="text-brand-brown group-hover:text-brand-blue">Connect with tools you use</p>
          </div>
        </nuxt-link>
      </div>
    </div>
    <div class="container max-w-3xl mt-8 text-center">
      <a href="https://app.churnkey.co/register">
        <ck-button size="lg" class="max-w-full mr-4 mb-4">
          <span class="px-16 xl:px-4 text-center text-lg font-semibold whitespace-nowrap">
            Get Started for Free
            <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs"/></span>
          </span>
        </ck-button>
      </a>

      <a @click="scheduleCall" class="max-w-full mr-4 mb-4 sm:mb-10">
        <ck-button size="lg" bg="bg-white" color="text-brand-blue" border="border-none">
          <span class="px-20 xl:px-4 text-center text-lg font-semibold whitespace-nowrap text-brand-blue">
            Schedule a Demo
          </span>
        </ck-button>
      </a>
    </div>
    <div class="container max-w-3xl text-center font-medium text-brand-brown md:text-lg md:mt-6 mt-8">
      Every month, we’ll calculate the lowest price based on monthly revenue as reported by Stripe.
      <a @click="scheduleCall" class="text-brand-blue font-semibold">Let's talk </a> to craft a custom Enterprise plan
      for you.
    </div>
    <div class="mt-12 md:mt-20 container max-w-4xl">
      <div class="flex justify-items-center flex-grow ">
        <img class="flex-grow hidden md:inline" :src="require(`~/assets/images/brand/squiggle.svg`)" />
        <span class="px-8 text-brand-brown font-semibold text-xl flex-grow text-center">We also offer…</span>
        <img class="flex-grow hidden md:inline" :src="require(`~/assets/images/brand/squiggle.svg`)" />
      </div>
    </div>
    <div class="mt-8 md:mt-16 container max-w-4xl">
      <p class="font-bold text-2xl md:text-4xl text-center">
        Churnkey Lite: $39 per month
      </p>
      <p class="mt-3 text-xl font-medium text-brand-brown max-w-3xl mx-auto text-center">
        Collect and track feedback from everyone who cancels. Learn how to improve your product over time.
      </p>
      <div class="container max-w-2xl mt-10 md:mt-16">
        <div class="md:grid md:grid-cols-2">
          <nuxt-link to="/feature/cancellation-insights" class="mb-8 flex justify-center md:justify-end group">
            <img :src="require(`~/assets/images/brand/nav-insights.svg`)" />

            <div class="w-56 ml-4">
              <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Customer Insights</h4>
              <p class="text-brand-brown group-hover:text-brand-blue">Answers for cancels</p>
            </div>
          </nuxt-link>

          <div class="mb-8 flex opacity-20 cursor-not-allowed justify-center md:justify-start group">
            <img :src="require(`~/assets/images/brand/nav-segments.svg`)" />

            <div class="w-56 ml-4">
              <h4 class="text-brand-black font-semibold">Segments</h4>
              <p class="text-brand-brown">Craft unique experiences</p>
            </div>
          </div>

          <div class="mb-8 flex opacity-20 cursor-not-allowed justify-center md:justify-end group">
            <img :src="require(`~/assets/images/brand/nav-offers.svg`)" />

            <div class="w-56 ml-4">
              <h4 class="text-brand-black font-semibold">Dynamic Offers</h4>
              <p class="text-brand-brown">Deals to prevent churn</p>
            </div>
          </div>

          <div class="mb-8 flex opacity-20 cursor-not-allowed justify-center md:justify-start group">
            <img :src="require(`~/assets/images/brand/nav-recordings.svg`)" />

            <div class="w-56 ml-4">
              <h4 class="text-brand-black font-semibold">Session Recordings</h4>
              <p class="text-brand-brown">See how customers react</p>
            </div>
          </div>

          <div class="mb-8 flex opacity-20 cursor-not-allowed justify-center md:justify-end group">
            <img :src="require(`~/assets/images/brand/nav-no-code.svg`)" />

            <div class="w-56 ml-4">
              <h4 class="text-brand-black font-semibold">No-Code Editing</h4>
              <p class="text-brand-brown">Ship changes, fast</p>
            </div>
          </div>

          <div class="mb-8 flex opacity-20 cursor-not-allowed justify-center md:justify-start group">
            <img :src="require(`~/assets/images/brand/nav-pauses.svg`)" />

            <div class="w-56 ml-4">
              <h4 class="text-brand-black font-semibold">Subscription Pauses</h4>
              <p class="text-brand-brown">Empower your customers</p>
            </div>
          </div>

          <div class="mb-8 flex opacity-20 cursor-not-allowed justify-center md:justify-end group">
            <img :src="require(`~/assets/images/brand/nav-webhooks.svg`)" />

            <div class="w-56 ml-4">
              <h4 class="text-brand-black font-semibold">Webhooks</h4>
              <p class="text-brand-brown">Custom callbacks</p>
            </div>
          </div>

          <div class="mb-8 flex opacity-20 cursor-not-allowed justify-center md:justify-start group">
            <img :src="require(`~/assets/images/brand/nav-integrations.svg`)" />

            <div class="w-56 ml-4">
              <h4 class="text-brand-black font-semibold">Integrations</h4>
              <p class="text-brand-brown">Connect with tools you use</p>
            </div>
          </div>
        </div>
      </div>
      <div class="mt-8 text-center">
        <a href="https://app.churnkey.co/register">
          <ck-button size="lg" bg="bg-white" color="text-brand-blue" border="border-none">
            <span class="px-4 text-center text-lg font-semibold whitespace-nowrap">
              Get Started with Churnkey Lite
              <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs"/></span>
            </span>
          </ck-button>
        </a>
      </div>
    </div>
    <section class="mt-8 md:mt-16">
      <div class="bg-brand-sand py-3 rounded-none md:rounded-2xl container max-w-5xl">
        <Testimonial :image="require(`~/assets/images/people/impeccable-investor-headshot.jpg`)">
          Over the last 45 days, I've been able to lower churn by over 40% thanks to Churnkey's cancellation survey and
          win-back offers. As a super busy CEO, I love how simple Churnkey makes it to integrate, manage, and track. I'm
          just surprised my churn has dropped that fast.

          <template v-slot:author>
            Austin Bouley, <br />
            CEO of Impeccable Investor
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
              <a class="text-brand-blue" href="https://churnkey.gitbook.io/churnkey/installing-churnkey"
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
  title: `Churnkey | Pricing`,
  description: `Churnkey handles the heavy lifting for your SaaS's offboarding experience. One line of code cuts churn in minutes thanks to dynamic deals, session recording, insights and more. Book a demo or try it free.`,
  image: 'https://churnkey.co/img/og-image.jpg',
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
