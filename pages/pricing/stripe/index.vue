<template>
  <div>
    <div class="pt-14">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <nuxt-img
            loading="lazy"
            placeholder
            class="align-middle inline mb-10  hover:rotate-6 text-brand-black hover:scale-125 transition-all"
            src="/images/pricing/roi.svg"
          />
          <h2 class="font-semibold text-3xl lg:text-5xl text-brand-black">
            “A complete game changer for our business. 10/10 recommend.”
          </h2>
          <div class="md:flex md:items-center md:justify-center py-4">
            <div class="md:flex-shrink-0">
              <img class="mx-auto h-10 w-10 rounded-full" src="/images/people/charley-headshot.jpeg" />
            </div>
            <div class="mt-3 text-center md:mt-0 md:ml-4 md:flex md:items-center">
              <div class="text-base font-medium text-brand-black">
                <slot name="author">Charley Burtwistle</slot>
              </div>

              <svg class="hidden md:block mx-1 h-5 w-5 text-brand-yellow" fill="currentColor" viewBox="0 0 20 20">
                <path d="M11 0h3L9 20H6l5-20z" />
              </svg>

              <div class="text-base font-medium text-brand-brown">
                <slot name="title">Senior Director of Core Subscription, Buildertrend</slot>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Pricing Slider -->
    <div class="bg-white pt-14 pb-20 px-5">
      <div
        class="max-w-6xl mx-auto grid lg:grid-cols-[1.75fr,minmax(350px,1fr)] rounded-2xl border-4 border-brand-sand"
      >
        <div>
          <div class="p-7 lg:p-10">
            <p class="text-base text-brand-blue font-semibold">What's your churn volume?</p>
            <p class="mt-7 text-2xl font-semibold">
              <span class="bg-brand-medium-blue px-2 py-1 rounded-md">Up to {{ churnAmount }}</span> in monthly churn
            </p>
            <p class="text-brand-brown text-sm max-w-sm mt-5">
              Pricing is based on monthly churned revenue. It's guaranteed and fixed for 12 months.
            </p>
            <div class="pl-2 pr-5 lg:pr-8 py-5 lg:py-8">
              <vue-slider v-model="churnAmount" :marks="showMarks" :data="churnSteps" :dot-size="28"> </vue-slider>
            </div>
            <div class="flex items-center justify-between md:hidden">
              <p>$5k</p>
              <p>$500k+</p>
            </div>
          </div>
          <div class="p-7 lg:p-10 border-t-4 border-brand-sand">
            <p class="text-sm text-brand-blue font-semibold">Expected Results</p>
            <p class="text-brand-brown text-sm max-w-sm mt-2">
              Based on {{ churnAmount }} in monthly churn, we're confident that you can <span class="font-semibold text-brand-black">expect these results</span> after
              integrating Churnkey:
            </p>
            <ul role="list" class="text-brand-brown text-sm max-w-sm mt-4 space-y-1">
              <template v-for="result in activePrice.expectedResults">
                <li :key="result">
                  <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 inline text-brand-green" />
                  {{ result }}
                </li>
              </template>
            </ul>
          </div>
        </div>
        <div
          class="flex flex-col justify-between px-7 lg:px-10 py-7 rounded-b-xl lg:rounded-b-none border-t-4 lg:border-t-0 lg:rounded-r-xl lg:border-l-4  border-brand-sand bg-brand-light-sand"
        >
          <div>
            <div class="flex justify-center mb-7" v-if="activePrice.allowMonthlyPayments">
              <div class="text-brand-brown font-semibold text-xs bg-brand-sand rounded-lg p-0.5 inline-flex gap-0.5">
                <button
                  :class="{
                    'bg-white text-brand-black rounded-md px-3 py-2': billingCycleIsMonthly,
                    'rounded-md px-3 py-2 hover:bg-white/40': !billingCycleIsMonthly,
                  }"
                  @click="setBillingCycle(true)"
                >
                  Paid Monthly
                </button>
                <button
                  :class="{
                    'bg-white text-brand-black rounded-md px-3 py-2': !billingCycleIsMonthly,
                    'rounded-md px-3 py-2 hover:bg-white/40': billingCycleIsMonthly,
                  }"
                  @click="setBillingCycle(false)"
                >
                  Paid Annually
                </button>
              </div>
            </div>
            <div class="bg-brand-sand rounded-lg p-4 text-brand-brown mt-3">
              <p class="text-2xl font-medium">
                {{ activeTier.name }}
              </p>
              <div class="flex gap-3 items-center">
                <p class="text-brand-black font-semibold text-4xl m-0">
                  {{ billingCycleIsMonthly ? activePrice.priceMonthly : activePrice.priceAnnually }}
                </p>
                <div class="text-xs">
                  <p class="m-0">per month</p>
                  <p class="m-0">
                    billed {{ billingCycleIsMonthly && activePrice.allowMonthlyPayments ? 'monthly' : 'annually' }}
                  </p>
                </div>
              </div>
            </div>
            <div>
              <ul role="list" class="text-brand-brown text-sm max-w-sm mt-4 space-y-1">
                <template v-for="feature in activeTier.planIncludes">
                  <li :key="feature">
                    <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 inline text-brand-green" />
                    {{ feature }}
                  </li>
                </template>
              </ul>
            </div>
          </div>
          <div class="mt-5">
            <a
              :href="activeTier.primaryHref"
              class="block w-full rounded-md bg-brand-blue px-6 py-3 text-center text-base font-semibold text-white shadow-sm hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
            >
              {{ activeTier.primaryLabel }}
              <span class="animate-arrow">
                <font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
              </span>
            </a>
            <a
              v-if="activeTier.secondaryHref"
              :href="activeTier.secondaryHref"
              class="block w-full rounded-md bg-brand-sand px-6 py-3 text-center text-base font-semibold text-brand-brown hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-brown/50 mt-3 border-2 border-brand-sand border-solid"
            >
              {{ activeTier.secondaryLabel }}
              <span class="animate-arrow">
                <font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
              </span>
            </a>
            <p class="text-xs text-center text-brand-brown mt-6">
              {{ activeTier.finePrint }}
            </p>
          </div>
        </div>
      </div>
    </div>
    <!-- Pricing Slider -->

    <!-- Free -->
    <div class="container max-w-6xl mt-10 px-5">
      <h2 class="text-3xl font-semibold text-center text-brand-black">
        Not sure what churn’s costing you? Get our free metrics.
      </h2>
    </div>

    <template>
      <div class="bg-white pt-14 pb-20 px-5">
        <div
          class="max-w-6xl mx-auto grid lg:grid-cols-[1.75fr,minmax(350px,1fr)] rounded-2xl border-4 border-brand-sand"
        >
          <div class="p-7 lg:p-10 lg:flex-auto">
            <h3 class="text-2xl font-semibold text-brand-black">Free Churn Metrics</h3>
            <p class="mt-3 text-xl text-brand-brown">
              Understand your churn problem. Everyone gets our churn metrics for free, and we'll be here when you're
              ready to take action.
            </p>
            <ul role="list" class="mt-6 grid grid-cols-1 gap-2 text-sm leading-6 text-brand-brown sm:grid-cols-2">
              <li v-for="feature in includedFeatures" :key="feature" class="flex gap-x-2">
                <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 inline mt-1  text-brand-green">
                </font-awesome-icon>
                {{ feature }}
              </li>
            </ul>
          </div>
          <div
            class="px-7 lg:px-10 py-7 rounded-b-xl border-t-4 lg:rounded-b-none lg:border-t-0 lg:rounded-r-xl lg:border-l-4 border-brand-sand bg-brand-light-sand text-center flex flex-col justify-center items-center"
          >
            <a
              href="https://app.churnkey.co/register/"
              class="lg:mt-10 block w-full rounded-md bg-brand-blue px-6 py-3 text-center text-base font-semibold text-white shadow-sm hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
            >
              Get Free Metrics
              <span class="animate-arrow">
                <font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
              </span>
            </a>
            <p class="mt-4 lg:mt-8 text-xs leading-6 text-brand-brown">
              No card required. Connects to your billing system quickly. SOC-2 secured, GDPR compliant.
            </p>
          </div>
        </div>
      </div>
    </template>

    <!-- Testimonial -->
    <section class="">
      <Testimonial image="/images/people/scott-headshot.jpg">
        The customer experience is unparalleled. Churnkey takes the time to understand our business, and the team goes
        out of its way to monitor our retention and offer recommendations whenever they see an opportunity to improve
        Cancel Flows or Payment Recovery.

        <template v-slot:author>
          Scott Meadows
        </template>
        <template v-slot:title>
          CEO, FastTranscripts.com
        </template>
      </Testimonial>
    </section>

    <FeatureGrid />

    <logo-divider />

    <!-- Question -->
    <div class="container max-w-screen-xl text-center">
      <h2 class="text-3xl font-semibold text-center text-brand-black mb-4">
        What do our customers say after using Churnkey?
      </h2>
      <p class="text-2xl font-medium text-brand-brown">
        “We couldn't be more pleased with the outcome!”
      </p>
      <div class="rounded-lg shadow-md inline-block mx-auto my-6">
        <a
          href="/case-studies"
          class="inline-block text-center rounded-lg border border-transparent bg-brand-blue px-6 py-3 text-base font-semibold text-white"
          aria-describedby="tier-scale"
        >
          Read Customer Stories
          <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" /> </span>
        </a>
      </div>
    </div>
    <!-- Images Section -->
    <div class="mt-8">
      <div
        class="flex justify-center gap-0 py-4 font-semibold overflow-hidden text-lg"
        onclick="location.href='/case-studies';"
      >
        <div
          class="relative w-80 h-fit flex-none overflow-hidden rounded-xl bg-brand-yellow rounded-2xl p-8 rotate-2 hover:rotate-0 text-brand-black hover:scale-105 cursor-pointer transition-all"
        >
          "The results are immediate. We've been able to reliably reduce the number of users churning on our product.The
          product is constantly improving and the technical support is excellent."
        </div>

        <div
          class="relative w-80 h-fit flex-none -rotate-6 bg-brand-purple text-white rounded-2xl p-8 hover:scale-105 hover:rotate-0 cursor-pointer transition-all"
        >
          "I can confidently say that it has been an absolute game-changer for my business. With a jaw-dropping 1600%
          ROI from our subscription, Churnkey has exceeded our expectations and truly delivered on their promises."
        </div>
        <div
          class="relative w-80 mt-12 h-fit flex-none bg-[#2888A6] rotate-6 text-white rounded-2xl p-8 hover:scale-105 hover:rotate-0 cursor-pointer transition-all"
        >
          "Churnkey allows us to help our customers while giving me the headspace to focus on product, community, and
          growth."
        </div>
        <div
          class="relative w-80 h-fit flex-none bg-[#FFCD9C] -rotate-2 rounded-2xl p-8 hover:scale-105 hover:rotate-0 cursor-pointer transition-all"
        >
          "Churnkey’s retention platform is in a league of its own. Cancel flows and dunning are easy to set up,
          extremely effective for reducing churn, and constantly being improved to stay on the cutting edge of retention
          strategy."
        </div>
      </div>
    </div>

    <!-- Testimonial -->
    <section class="py-0">
      <div class="bg-white py-1 rounded-none md:rounded-2xl container max-w-5xl">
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
      <h2 class="text-3xl text-brand-black font-semibold mb-4 text-center">Got questions?</h2>
      <div class="mt-6">
        <div class="md:grid grid-cols-2 gap-8 gap-y-8 space-y-8 md:space-y-0">
          <div class="my-2">
            <p class="text-lg font-semibold text-brand-black">
              What payment providers do you support?
            </p>

            <div class="text-base mt-4 text-brand-brown ">
              Stripe, Chargebee, Paddle, and Braintree. We're always adding more. Chat with us if you'd like to
              prioritize an integration.
            </div>
          </div>
          <div class="my-2">
            <p class="text-lg font-semibold text-brand-black">
              Can I cancel at any time?
            </p>

            <div class="text-base mt-4 text-brand-brown ">
              Correct. We don't lock you into a contract. You're in full control if you don't believe you're getting
              your money's worth.
            </div>
          </div>
          <div class="my-2">
            <p class="text-lg font-semibold text-brand-black">
              Will you help me set it up?
            </p>

            <div class="text-base mt-4 text-brand-brown ">
              Absolutely. We're quick to answer questions, and we'll even set up a call to walk you through the install.
              Many of our customers like us to be "on call" while they implement, even though a number of our customers
              have implemented Churnkey within 15-25 minutes.
            </div>
          </div>
          <div class="my-2">
            <p class="text-lg font-semibold text-brand-black">
              Can I talk with you about Churnkey now?
            </p>
            <div class="text-base mt-4 text-brand-brown ">
              Of course. Chat with us using the black button in the bottom right of this page.
            </div>
          </div>
          <div class="my-2">
            <p class="text-lg font-semibold text-brand-black">
              What does it take to implement?
            </p>
            <div class="text-base mt-4 text-brand-brown ">
              You can set Churnkey up in as little as 15 minutes (we've seen it happen). If you get fancier with
              segmentation or test environments, that adds a bit of overhead.
              <a class="text-brand-blue" href="https://docs.churnkey.co/installing-churnkey"
                >Check out our documentation</a
              >.
            </div>
          </div>
          <div class="my-2">
            <p class="text-lg font-semibold text-brand-black">
              How do you calculate pricing?
            </p>
            <div class="text-base mt-4 text-brand-brown ">
              We take into account factors such as your ARPA, cancellation volume, and more to ensure that we're
              delivering at least 5x ROI for you. Many customers experience ROI in the 10-20x range. If you're the rare
              account not seeing at least 5x ROI, we will adjust your pricing.
            </div>
          </div>
        </div>
      </div>
    </div>
    <logo-divider />
  </div>
</template>

<script setup></script>

<script>
import VueSlider from 'vue-slider-component/dist-css/vue-slider-component.umd.min.js';
import Testimonial from '@/components/UI/Testimonial.vue';
import FeatureGrid from '@/components/UI/FeatureGrid.vue';
import 'vue-slider-component/dist-css/vue-slider-component.css';
import 'vue-slider-component/theme/default.css';

const includedFeatures = [
  'Churn type breakdown',
  'Churn rates over time',
  'Revenue vs. logo churn',
  'Churn cohort analysis',
  'Cake charts, tables, and more',
  'Historical data analysis',
];

const meta = {
  title: `Churnkey Pricing | World-class retention automation, starting at $250 per month`,
  description: `Our all-in-one retention automation platform offers transparent pricing suitable for startups, high-volume subscription businesses, and every business in between.`,
  image: 'https://churnkey.co/img/og-img-2024.jpg',
};

export default {
  name: 'Pricing',
  components: {
    Testimonial,
    FeatureGrid,
    VueSlider,
  },
  data() {
    return {
      churnAmount: '$10k',
      churnSteps: ['$5k', '$10k', '$30k', '$50k', '$70k', '$90k', '$100k', '$250k', '$500k+'],
      billingCycleIsMonthly: false,
      showMarks: true,
      pricesBasedOnChurn: [
        {
          churnAmounts: ['$5k'],
          priceAnnually: '$250',
          priceMonthly: '$300',
          allowMonthlyPayments: true,
          expectedResults: ['MRR Boost: $1,500', '600% ROI Expected'],
        },
        {
          churnAmounts: ['$10k'],
          priceAnnually: '$500',
          priceMonthly: '$600',
          allowMonthlyPayments: true,
          expectedResults: ['MRR Boost: $3,000', '600% ROI Expected'],
        },
        {
          churnAmounts: ['$30k'],
          priceAnnually: '$900',
          priceMonthly: '$1,080',
          allowMonthlyPayments: true,
          expectedResults: ['MRR Boost: $9,000', '1,000% ROI Expected'],
        },
        {
          churnAmounts: ['$50k'],
          priceAnnually: '$1,300',
          priceMonthly: '$1,560',
          allowMonthlyPayments: true,
          expectedResults: ['MRR Boost: $12,000', '1,000% ROI Expected'],
        },
        {
          churnAmounts: ['$70k'],
          priceAnnually: '$1,600',
          priceMonthly: '$1,920',
          allowMonthlyPayments: true,
          expectedResults: ['MRR Boost: $13,500', '900% ROI Expected'],
        },
        {
          churnAmounts: ['$90k'],
          priceAnnually: '$1,900',
          priceMonthly: '$2,280',
          allowMonthlyPayments: true,
          expectedResults: ['MRR Boost: $15,000', '680% ROI Expected'],
        },
        {
          churnAmounts: ['$100k'],
          priceAnnually: '$2,050',
          priceMonthly: '$2,460',
          allowMonthlyPayments: true,
          expectedResults: ['MRR Boost: $18,000', '700% ROI Expected'],
        },
        {
          churnAmounts: ['$250k', '$500k+'],
          priceAnnually: 'Custom',
          priceMonthly: 'Custom',
          allowMonthlyPayments: false,
          expectedResults: ['1,000% ROI Expected', 'Typical MRR Boost: at least $45,000'],
        },
      ],
      showMoreFeatures: false,
      tiers: [
        {
          name: 'Starter',
          churnSteps: ['$5k'],
          primaryHref: 'https://app.churnkey.co/register',
          primaryLabel: 'Start 14-day Trial',
          finePrint: 'Connects to your billing system quickly. SOC-2 secured, GDPR compliant.',
          planIncludes: [
            'Churn Metrics',
            'Cancel Flows & Reactivations',
            'Payment Recovery',
            'SMS Payment Recovery (Available)',
            'Feedback AI (Available)',
          ],
        },
        {
          name: 'Scale',
          churnSteps: ['$10k', '$30k'],
          primaryHref: 'https://app.churnkey.co/register',
          primaryLabel: 'Start 14-day Trial',
          secondaryHref: '/schedule-a-demo',
          secondaryLabel: 'Talk About Your Churn',
          finePrint: 'Connects to your billing system quickly. SOC-2 secured, GDPR compliant.',
          planIncludes: [
            'Churn Metrics',
            'Cancel Flows & Reactivations',
            'Payment Recovery',
            'SMS Payment Recovery (Available)',
            'Feedback AI (Available)',
            'White Label Option',
            'ROI Guarantee',
            'Custom Integrations API (Available)',
          ],
        },
        {
          name: 'Scale',
          churnSteps: ['$50k', '$70k', '$90k'],
          primaryHref: '/schedule-a-demo',
          primaryLabel: 'Get a Pricing Quote',
          finePrint:
            'Talk with our Retention Specialists who will analyze your churn volume and tailor solutions to your business. SOC-2 secured, GDPR compliant.',
          planIncludes: [
            'Churn Metrics',
            'Cancel Flows & Reactivations',
            'Payment Recovery',
            'SMS Payment Recovery (Available)',
            'Feedback AI (Available)',
            'White Label Option',
            'ROI Guarantee',
            'Custom Integrations API (Available)',
          ],
        },
        {
          name: 'Enterprise',
          churnSteps: ['$100k', '$250k', '$500k+'],
          primaryHref: '/schedule-a-demo',
          primaryLabel: 'Request a Custom Quote',
          finePrint:
            'Talk with our Retention Specialists who will analyze your churn volume and tailor a quote to your business. Custom onboarding available. SOC-2 compliant.',
          planIncludes: [
            'Churn Metrics',
            'Cancel Flows & Reactivations',
            'Payment Recovery',
            'SMS Payment Recovery',
            'Feedback AI',
            'White Label Option',
            'ROI Guarantee',
            'Custom Integrations API',
            'Bulk Data API',
          ],
        },
      ],
    };
  },
  computed: {
    activeTier() {
      return this.getActiveTier(this.tiers, this.churnAmount);
    },
    activePrice() {
      return this.getActivePrice(this.pricesBasedOnChurn, this.churnAmount);
    },
  },
  mounted() {
    this.updateMarksVisibility(); // Check on page load
    window.addEventListener('resize', this.updateMarksVisibility);
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.updateMarksVisibility);
  },
  methods: {
    getActiveTier(tiers, churnAmount) {
      return tiers.find((tier) => tier.churnSteps.includes(churnAmount));
    },
    getActivePrice(pricesBasedOnChurn, churnAmount) {
      return pricesBasedOnChurn.find((price) => price.churnAmounts.includes(churnAmount));
    },
    setBillingCycle(isMonthly) {
      this.billingCycleIsMonthly = isMonthly;
    },
    updateMarksVisibility() {
      this.showMarks = window.innerWidth >= 768;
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
