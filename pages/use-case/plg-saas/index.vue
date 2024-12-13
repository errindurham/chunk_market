<template>
  <section>
    <main class="lg:relative bg-[#FCF7F3] border-2 border-brand-sand max-w-7xl mx-auto xl:rounded-3xl lg:mt-12">
      <div class="mx-auto max-w-7xl w-full pt-12 pb-12 text-center lg:py-16 lg:text-left">
        <div class="px-8 lg:px-14 lg:w-3/5">
          <h1 class="text-4xl md:text-5xl font-semibold text-brand-black leading-snug md:leading-normal">
            Seal the leaks in your product-led growth funnels.
          </h1>
          <p class="mt-12 max-w-md mx-auto text-xl lg:text-2xl text-brand-brown md:mt-5 md:max-w-4xl leading-relaxed">
            <span class="font-medium text-brand-brown"
              >Churnkey is a purpose-built retention automation tool for PLG SaaS businesses. Integrate Churnkey with
              your payment system and immediately become the hero that solved churn.
            </span>
          </p>
          <div class="mt-10 sm:flex sm:justify-center lg:justify-start">
            <div class="rounded-md shadow cursor-pointer">
              <a
                href="/schedule-a-demo/"
                class="cursor-pointer w-full flex items-center justify-center px-4 py-3 border border-transparent text-base font-semibold rounded-md text-white bg-brand-blue hover:bg-brand-blue-700 md:py-4 md:text-lg md:px-10"
              >
                Book a Demo
                <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs"/></span>
              </a>
            </div>
            <div class="mt-3 rounded-md shadow sm:mt-0 sm:ml-3">
              <a
                href="/pricing"
                class="w-full cursor-pointer flex items-center justify-center px-4 py-3 border border-transparent text-base font-semibold rounded-md text-brand-blue bg-white hover:bg-gray-50 md:py-4 md:text-lg md:px-10"
              >
                Start Trial
                <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs"/></span>
              </a>
            </div>
          </div>
          <div>
            <div>
              <div class="text-brand-brown font-medium mt-6 text-md text-left inline-block mx-auto">
                <div>
                  <span class="text-brand-green">
                    <font-awesome-icon :icon="['fas', 'check']" class="mr-2" />
                  </span>
                  Start for free
                </div>
                <div class="mt-2">
                  <span class="text-brand-green">
                    <font-awesome-icon :icon="['fas', 'check']" class="mr-2" />
                  </span>
                  Pricing tailored for you
                </div>
                <div class="mt-2">
                  <span class="text-brand-green">
                    <font-awesome-icon :icon="['fas', 'check']" class="mr-2" />
                  </span>
                  ROI guaranteed
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        class="relative w-full lg:absolute lg:inset-y-0 lg:right-0 lg:w-2/5 lg:h-full border-l-2 border-brand-sand md:grid content-center px-10 pb-10 rounded-tr-3xl rounded-br-3xl hidden "
      >
        <div class="space-y-8">
          <dl class="">
            <div class="relative">
              <h2 class="text-brand-black font-semibold text-2xl mb-8">Our typical customer...</h2>
              <dt class="align-middle">
                <div
                  class="absolute flex items-center justify-center h-10 w-10 rounded-full bg-brand-green text-white "
                >
                  <img class="text-white h-1/3" src="~/static/images/samples/index/triangle-dn.png" alt="" />
                </div>
                <p class="ml-14 text-lg leading-6 font-medium text-brand-brown pt-2">
                  Lowers cancellations up to 54%
                </p>
              </dt>
            </div>
          </dl>
          <dl class="">
            <div class="relative">
              <dt>
                <div
                  class="absolute flex items-center justify-center h-10 w-10 rounded-full bg-brand-yellow text-white"
                >
                  <img class="text-white h-1/3" src="~/static/images/samples/index/triangle-up.png" alt="" />
                </div>
                <p class="ml-14 text-md md:text-lg leading-6 font-medium text-brand-brown pt-2">
                  Recovers up to 89% of failed payments
                </p>
              </dt>
            </div>
          </dl>
          <dl class="">
            <div class="relative">
              <dt>
                <div
                  class="absolute flex items-center justify-center h-10 w-10 rounded-full bg-brand-purple text-white"
                >
                  <img class="text-white h-1/3" src="~/static/images/samples/index/triangle-up.png" alt="" />
                </div>
                <p class="ml-14 text-md md:text-lg leading-6 font-medium text-brand-brown pt-2">
                  Reactivates up to 34% of subscriptions
                </p>
              </dt>
            </div>
          </dl>
          <dl class="">
            <div class="relative">
              <dt>
                <div class="absolute flex items-center justify-center h-10 w-10 rounded-full bg-brand-blue text-white">
                  <img class="text-white h-1/3" src="~/static/images/samples/index/triangle-up.png" alt="" />
                </div>
                <p class="ml-14 text-md md:text-lg leading-6 font-medium text-brand-brown pt-2">
                  Increases customer LTV by 28%
                </p>
              </dt>
            </div>
          </dl>
          <dl class="m">
            <div class="relative">
              <dt>
                <div class="absolute flex items-center justify-center h-10 w-10 rounded-full  bg-brand-red text-white">
                  <img class="text-white h-1/3" src="~/static/images/samples/index/triangle-up.png" alt="" />
                </div>
                <p class="ml-14 text-md md:text-lg leading-6 font-medium text-brand-brown pt-2">Boosts MRR by 14%</p>
              </dt>
            </div>
          </dl>
          <dl class="m">
            <div class="relative">
              <dt>
                <div
                  class="absolute flex items-center justify-center h-10 w-10 rounded-full  bg-brand-black text-white"
                >
                  <img class="text-white h-1/3" src="~/static/images/samples/index/triangle-up.png" alt="" />
                </div>
                <p class="ml-14 text-md md:text-lg leading-6 font-medium text-brand-brown pt-2">
                  Ups expansion revenue by 9%
                </p>
              </dt>
            </div>
          </dl>
        </div>
      </div>
    </main>

    <!-- Logocloud -->
    <div class="container px-5 mt-40 text-center">
      <p class="text-xl md:text-xl text-brand-green font-semibold uppercase tracking-widest">
        Join other Product-Led SaaS business that are using Churnkey to improve retention
      </p>
    </div>

    <div class="w-full overflow-hidden">
      <div class="companies__scroll flex w-screen items-center mt-12">
        <nuxt-img placeholder class="h-5" src="/images/logocloud/explodingtopics.svg" alt="Exploding Topics" />
        <nuxt-img placeholder class="h-7" src="/images/logocloud/jasper.svg" alt="Jasper" />
        <nuxt-img placeholder class="h-7" src="/images/logocloud/luxalgo.png" alt="LuxAlgo" />
        <nuxt-img placeholder class="h-7" src="/images/logocloud/wellsaid.svg" alt="Wellsaid Labs" />
        <nuxt-img placeholder class="h-7" src="/images/logocloud/buildertrend.svg" alt="Buildertrend" />
        <nuxt-img placeholder class="h-7" src="/images/logocloud/mobbin.svg" alt="Mobbin" />
        <nuxt-img placeholder class="h-6" src="/images/logocloud/veed.svg" alt="VEED.io" />
        <nuxt-img placeholder class="h-8" src="/images/logocloud/sudowrite-logo.svg" alt="Sudowrite" />
        <nuxt-img placeholder class="h-6" src="/images/logocloud/everbee.svg" alt="EverBee" />
        <nuxt-img placeholder class="h-8" src="/images/logocloud/copy.ai.svg" alt="Copy.ai" />
        <nuxt-img placeholder class="h-8" src="/images/logocloud/jenni.svg" alt="Jenni.ai" />
        <nuxt-img placeholder class="h-7" src="/images/logocloud/rb2b.png" alt="RB2B" />
        <nuxt-img placeholder class="h-7" src="/images/logocloud/cometly.svg" alt="Cometly" />
        <nuxt-img placeholder class="h-8" src="/images/logocloud/savvycal.svg" alt="SavvyCal" />
        <nuxt-img placeholder class="h-9" src="/images/logocloud/castos.svg" alt="Castos" />
        <nuxt-img placeholder class="h-8" src="/images/logocloud/faredrop.svg" alt="Faredrop" />
        <nuxt-img placeholder class="h-6" src="/images/logocloud/hostifi.png" alt="HostiFi" />
        <nuxt-img placeholder class="h-5" src="/images/logocloud/explodingtopics.svg" alt="Exploding Topics" />
        <nuxt-img placeholder class="h-7" src="/images/logocloud/jasper.svg" alt="Jasper" />
        <nuxt-img placeholder class="h-7" src="/images/logocloud/luxalgo.png" alt="LuxAlgo" />
        <nuxt-img placeholder class="h-7" src="/images/logocloud/wellsaid.svg" alt="Wellsaid Labs" />
        <nuxt-img placeholder class="h-7" src="/images/logocloud/buildertrend.svg" alt="Buildertrend" />
        <nuxt-img placeholder class="h-7" src="/images/logocloud/mobbin.svg" alt="Mobbin" />
        <nuxt-img placeholder class="h-6" src="/images/logocloud/veed.svg" alt="VEED.io" />
        <nuxt-img placeholder class="h-8" src="/images/logocloud/sudowrite-logo.svg" alt="Sudowrite" />
        <nuxt-img placeholder class="h-6" src="/images/logocloud/everbee.svg" alt="EverBee" />
        <nuxt-img placeholder class="h-8" src="/images/logocloud/copy.ai.svg" alt="Copy.ai" />
        <nuxt-img placeholder class="h-8" src="/images/logocloud/jenni.svg" alt="Jenni.ai" />
        <nuxt-img placeholder class="h-7" src="/images/logocloud/rb2b.png" alt="RB2B" />
        <nuxt-img placeholder class="h-7" src="/images/logocloud/cometly.svg" alt="Cometly" />
        <nuxt-img placeholder class="h-8" src="/images/logocloud/savvycal.svg" alt="SavvyCal" />
        <nuxt-img placeholder class="h-9" src="/images/logocloud/castos.svg" alt="Castos" />
        <nuxt-img placeholder class="h-8" src="/images/logocloud/faredrop.svg" alt="Faredrop" />
        <nuxt-img placeholder class="h-6" src="/images/logocloud/hostifi.png" alt="HostiFi" />
      </div>
    </div>

    <!-- Testimonial -->
    <section class="">
      <Testimonial image="/images/people/jarvis-headshot.jpg">
        Because of Churnkey, our marketing team was able to design the best exit funnel that increases LTV, reduced
        churn, and gives us the right insights to reactivate users.

        <template v-slot:author>
          Austin Distel
        </template>
        <template v-slot:title>
          CMO of Jasper
        </template>
      </Testimonial>
    </section>

    <!-- Problem -->
    <main class="lg:relative bg-[#FCF7F3] max-w-6xl mx-auto pt-20 pb-10 md:rounded-3xl mt-24 mb-20">
      <section>
        <div class="container max-w-screen-xl mb-10 lg:px-20">
          <nuxt-img
            placeholder
            class="mb-10 w-16 inline-block -mt-36"
            src="/images/samples/logo-badge.svg"
            alt="No Churn"
          />
          <h2 class="text-3xl md:text-4xl font-semibold text-brand-black mb-6">
            We're everything your <span class="text-brand-green">product-obsessed team</span> needs to improve
            retention, automatically.
          </h2>
          <p class="text-xl md:text-2xl font-medium text-brand-brown mb-6">
            Product-Led SaaS companies are great at crushing growth and filling their inbound funnel. And yet, churn is
            an inevitable problem that always follows growth. Where do you even start?
          </p>
          <p class="text-xl md:text-2xl font-medium text-brand-brown mb-6">
            Your Product & Growth team should focus on well… Product & Growth. Let Churnkey take the lead on your
            retention efforts and reduce churn in a comprehensive way that fits right into your PLG tech stack.
          </p>
          <div class="mt-18 lg:px-20">
            <nuxt-img placeholder class="my-10" src="/images/samples/index/mrr-hero.png" alt="Your MRR on Churnkey" />
          </div>
        </div>
      </section>
    </main>

    <!--  Alternating TUI -->
    <template v-for="(feature, featIdx) in featuresTop">
      <div class="relative bg-white pt-16 overflow-hidden" :key="feature.title">
        <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
          <div
            :class="[
              featIdx % 2 !== 0 ? 'lg:col-start-2' : '',
              'px-4 max-w-xl mx-auto sm:px-6 lg:py-32 lg:max-w-none lg:mx-0 lg:px-0',
            ]"
          >
            <div>
              <div class="mt-6">
                <h2 class="text-3xl font-semibold text-brand-black">
                  {{ feature.title }}
                </h2>
                <div class="mt-6 max-w-xl space-y-8 text-base leading-7 text-brand-brown lg:max-w-none">
                  <ul class="space-y-5">
                    <template v-for="(bullet, bulIdx) in feature.bullets">
                      <li class="flex font-medium text-xl text-brand-brown" :key="bulIdx">
                        <img class="h-7 w-7 mr-4" src="/images/brand/nav-check.svg" />
                        {{ bullet }}
                      </li>
                    </template>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div :class="[featIdx % 2 !== 0 ? 'lg:col-start-1' : '', 'mt-12 sm:mt-16 lg:mt-0']">
            <div
              :class="[
                featIdx % 2 !== 0 ? 'pr-4 -ml-48 sm:pr-6 md:-ml-16' : 'pl-4 -mr-48 sm:pl-6 md:-mr-16',
                'lg:px-0 lg:m-0 lg:relative lg:h-full',
              ]"
            >
              <nuxt-img
                loading="lazy"
                placeholder
                :class="[
                  featIdx % 2 !== 0 ? 'lg:right-0' : 'lg:left-0',
                  'w-full lg:absolute lg:h-full lg:w-auto lg:max-w-none',
                ]"
                :src="feature.imagePath"
                :alt="feature.imageAlt"
              />
            </div>
          </div>
        </div>
      </div>
    </template>

		<!-- Integrations -->
		<main class="lg:relative bg-brand-blue max-w-7xl mx-auto text-white xl:rounded-3xl mt-20 lg:my-20">
      <div class="mx-auto max-w-7xl w-full pt-12 pb-12 text-center lg:py-24 lg:text-left">
        <div class="px-8 lg:px-14 lg:w-3/5">
          <h1 class="text-4xl font-semibold leading-normal">
            <span class="block xl:inline">
              Powered by the integrations that power your business.
            </span>
          </h1>
          <p class="mt-3 max-w-md mx-auto text-lg sm:text-xl md:mt-5 md:max-w-4xl">
            Churnkey integrates with a number of payment processors and the tools your business uses every day. We also offer private APIs that we can provision exclusively for your business. Talk with us if you don't see what you need or want to learn more.</span>
          </p>
          <div class="mt-10 sm:flex sm:justify-center lg:justify-start">
            <div class="mt-3 rounded-md shadow sm:mt-0">
              <a
              href="/schedule-a-demo/"
                class="w-full cursor-pointer flex items-center justify-center px-8 py-3 border border-transparent text-base font-semibold rounded-md text-brand-blue bg-white md:py-4 md:text-lg md:px-10"
              >
                Talk With Us
                <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs"/></span>
              </a>
            </div>
          </div>
        </div>
      </div>
      <div
        class="relative w-full lg:absolute lg:inset-y-0 lg:right-0 lg:w-2/5 lg:h-full bg-cover bg-center bg-opacity-25 bg-[url('~/static/images/samples/integrations-hero.png')] border-l-2 border-[#4E6CDB] align-middle py-12 md:py-20 pl-10 rounded-tr-3xl rounded-br-3xl"
      >
        <div class="align-middle">
          <dl class="space-y-10">
            <div class="relative">
              <h2 class="font-semibold text-2xl mb-6">We integrate with...</h2>
              <dt class="align-middle">
                <div class="absolute flex items-center justify-center h-10 w-10  text-white">
                  <img src="~/static/images/integrations/icons/stripe.svg" class="border-2 border-[#4E6CDB] rounded-xl" />
                </div>
                <p class="ml-14 text-lg leading-6 font-medium pt-2">
                  Stripe
                </p>
              </dt>
            </div>
          </dl>
          <dl class="mt-10 space-y-10">
            <div class="relative">
              <dt>
                <div
                  class="absolute flex items-center justify-center h-10 w-10 rounded-full text-white"
                >
                  <img src="~/static/images/integrations/icons/chargebee.jpeg" class="border-2 border-[#4E6CDB] rounded-xl" />
                </div>
                <p class="ml-14 text-md md:text-lg leading-6 font-medium pt-2">
                  Chargebee
                </p>
              </dt>
            </div>
          </dl>
          <dl class="mt-10 space-y-10">
            <div class="relative">
              <dt>
                <div
                  class="absolute flex items-center justify-center h-10 w-10 rounded-full bg-brand-purple text-white"
                >
                  <img src="~/static/images/integrations/icons/paddle-icon.jpeg" class="border-2 border-[#4E6CDB] rounded-xl" />
                </div>
                <p class="ml-14 text-md md:text-lg leading-6 font-medium pt-2">
                  Paddle
                </p>
              </dt>
            </div>
          </dl>
          <dl class="mt-10 space-y-10">
            <div class="relative">
              <dt>
                <div class="absolute flex items-center justify-center h-10 w-10 rounded-full bg-brand-green text-white">
                  <img class="text-white h-1/3 rotate-90" src="~/static/images/samples/index/triangle-up.png" alt="" />
                </div>
                <p class="ml-14 text-md md:text-lg leading-6 font-medium pt-2">
                  ...and more.
                </p>
              </dt>
            </div>
          </dl>
        </div>
      </div>
    </main>

    <!--  Alternating TUI -->
    <template v-for="(feature, featIdx) in featuresBottom">
      <div class="relative bg-white pt-16 overflow-hidden" :key="feature.title">
        <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
          <div
            :class="[
              featIdx % 2 !== 0 ? 'lg:col-start-2' : '',
              'px-4 max-w-xl mx-auto sm:px-6 lg:py-32 lg:max-w-none lg:mx-0 lg:px-0',
            ]"
          >
            <div>
              <div class="mt-6">
                <h2 class="text-3xl font-semibold text-brand-black">
                  {{ feature.title }}
                </h2>
                <div class="mt-6 max-w-xl space-y-8 text-base leading-7 text-brand-brown lg:max-w-none">
                  <ul class="space-y-5">
                    <template v-for="(bullet, bulIdx) in feature.bullets">
                      <li class="flex font-medium text-xl text-brand-brown" :key="bulIdx">
                        <img class="h-7 w-7 mr-4" src="/images/brand/nav-check.svg" />
                        {{ bullet }}
                      </li>
                    </template>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div :class="[featIdx % 2 !== 0 ? 'lg:col-start-1' : '', 'mt-12 sm:mt-16 lg:mt-0']">
            <div
              :class="[
                featIdx % 2 !== 0 ? 'pr-4 -ml-48 sm:pr-6 md:-ml-16' : 'pl-4 -mr-48 sm:pl-6 md:-mr-16',
                'lg:px-0 lg:m-0 lg:relative lg:h-full',
              ]"
            >
              <nuxt-img
                loading="lazy"
                placeholder
                :class="[
                  featIdx % 2 !== 0 ? 'lg:right-0' : 'lg:left-0',
                  'w-full lg:absolute lg:h-full lg:w-auto lg:max-w-none',
                ]"
                :src="feature.imagePath"
                :alt="feature.imageAlt"
              />
            </div>
          </div>
        </div>
      </div>
    </template>

    <section class="pb-16 mt-40">
      <call-to-action></call-to-action>
    </section>
  </section>
</template>

<script>
import CallToAction from '@/components/UI/CallToAction.vue';
import Testimonial from '@/components/UI/Testimonial.vue';

const meta = {
  title: `Seal the leaks in your product-led growth funnels.`,
  description: `Churnkey is a purpose-built retention automation tool for PLG SaaS businesses. Integrate Churnkey with your payment system and immediately become the hero that solved churn.`,
  image: 'https://churnkey.co/img/og-img-2024.jpg',
};

const featuresTop = [
  {
    title: 'Deploy automated retention flows that save.',
    bullets: [
      'Customize and automate your customer cancellation flows based on any user data point.',
      'Recover up to 60% of failed payments at scale from self-serve customers.',
      'Personalize retention flows based on any user criteria: trialing, plan type, self-serve, feature usage, and more.',
    ],
    imagePath: '/images/samples/index/cancel-flows-v2.jpg',
    imageAlt: 'Churnkey automated retention flows',
  },
  {
    title: 'Transform customer cancellation reasons into product growth.',
    bullets: [
      'Automatically capture customer cancellation reasons.',
      'Churnkey’s Feedback AI, spots cancellation trends and tells you how much lost MRR is tied to each.',
      'Identify, aggregate, and surface customer churn trends that you may be missing.',
    ],
    imagePath: '/images/samples/features/customer-health/feature-3.jpg',
    imageAlt: 'Churnkey cancellation reasons',
  },
];

const featuresBottom = [
  {
    title: 'Bring back lost customers with targeted reactivation campaigns.',
    bullets: [
      'Use cancellation data and feedback to unlock win-back campaigns that work.',
      'Personalize Reactivation emails with user data to reinforce value and FOMO.',
      'Incentivize canceled customers to resubscribe with one-click offer redemptions.',
    ],
    imagePath: '/images/samples/features/reactivations/feature-1.jpg',
    imageAlt: 'Churnkey targeted reactivation campaigns',
  },
  {
    title: 'Predict churn before it happens.',
    bullets: [
      'Churnkey’s AI Models combine billing & usage data to predict churn.',
      'Visualize & quantify at-risk MRR.',
      'Understand  how much MRR is stuck in your PLG funnels.',
    ],
    imagePath: '/images/samples/features/customer-health/feature-1.jpg',
    imageAlt: 'Churnkey Churn Prediction',
  },
];

export default {
  name: 'PLGSaaS',
  components: {
    CallToAction,
    Testimonial,
  },
  data() {
    return {
      email: '',
      featuresTop,
      featuresBottom,
    };
  },
  methods: {},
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
