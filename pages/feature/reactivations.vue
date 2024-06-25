<template>
  <div>
    <div class="relative">
      <!-- Hero -->
      <section class="relative pt-10">
        <div class="mx-auto max-w-screen-2xl w-full pt-0 pb-0 lg:pb-8 text-center lg:text-left lg:flex">
          <div class="xl:w-1/2 lg:w-3/5 xl:pl-16 px-8 md:px-12 xl:pt-12">
            <h1 class="text-md font-semibold text-brand-red">
              <nuxt-img
                loading="lazy"
                placeholder
                class="w-5 align-middle mr-2 -mt-1 inline"
                src="/images/samples/features/cancel-flows/sub-brand.svg"
              />
              Reactivation &amp; Winback Campaigns
            </h1>
            <h2 class="text-4xl md:text-5xl font-semibold text-brand-black my-5 leading-tight">
              How much revenue are you leaving on the table?
            </h2>
            <h3 class="mt-4 pb-8 text-2xl font-medium text-brand-brown max-w-screen-lg mx-auto">
              Win back up to 34% of former customers through timed, personalized, and targeted offers. Leverage our one-click reactivation campaigns to maximize revenue potential. 
            </h3>
            <div class="sm:flex sm:justify-center lg:justify-start">
              <div class="rounded-md shadow">
                <a
                  href="/pricing/"
                  class="cursor-pointer w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-semibold rounded-md text-white bg-brand-blue hover:bg-brand-blue-700 md:py-4 md:text-lg md:px-10"
                >
                  Reactivate Your Customers
                  <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" /> </span>
                </a>
              </div>
              <div class="mt-3 rounded-md shadow sm:mt-0 sm:ml-3 pointer">
                <a
                href="/schedule-a-demo/"
                  class="cursor-pointer w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-semibold rounded-md text-indigo-600 bg-white hover:bg-gray-50 md:py-4 md:text-lg md:px-10"
                >
                  Talk With Us
                  <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs"/></span>
                </a>
              </div>
            </div>
            <div>
              <div>
                <div class="text-brand-brown font-medium my-6 text-lg text-left inline-block mx-auto">
                  <div>
                    <span class="text-brand-green">
                      <font-awesome-icon :icon="['fas', 'check']" class="mr-2" />
                    </span>
                    Win back up to 34% of former customers 
                  </div>
                  <div class="mt-2">
                    <span class="text-brand-green">
                      <font-awesome-icon :icon="['fas', 'check']" class="mr-2" />
                    </span>
                    Utilize cancellation reasons for incredible personalization
                  </div>
                  <div class="mt-2">
                    <span class="text-brand-green">
                      <font-awesome-icon :icon="['fas', 'check']" class="mr-2" />
                    </span>
                    Effortless segmentation &amp; personalization
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="pl-0 lg:pl-4 xl:w-1/2 lg:w-2/5 xl:px-0 xl:m-0 lg:relative">
            <nuxt-img
              class="hidden xl:inline xl:absolute xl:top-10 xl:w-[48rem]"
              src="/images/samples/features/reactivations/hero-large.jpg"
              alt="Reactivations"
            />
            <nuxt-img
              loading="lazy"
              placeholder
              class="hidden xl:hidden lg:inline lg:absolute lg:w-[760px] lg:right-2 lg:top-0"
              src="/images/samples/features/reactivations/hero-medium.jpg"
              alt="Reactivations"
            />
            <nuxt-img
              loading="lazy"
              placeholder
              class="inline-block lg:hidden w-full mx-auto px-10"
              src="/images/samples/features/reactivations/hero-large.jpg"
              alt="Reactivations"
            />
          </div>
        </div>
      </section>
    </div>

    <!-- Testimonial -->
    <section class="">
      <Testimonial image="/images/people/originality-headshot.jpg">
        Churnkey has been a game changer for our business. We went from 33% churn before Churnkey and reduced it to 26% in just eight weeks. And it keeps dropping every day! A new product released this month just recovered a ton of revenue for us. I recommend Churnkey every chance I get!
        <template v-slot:author>
          Brady Cargle
        </template>
        <template v-slot:title>
          Originality.ai
        </template>
      </Testimonial>
    </section>

    <!-- Problem -->
    <!-- hide for now 
    <main class="lg:relative bg-[#FCF7F3] max-w-6xl mx-auto py-20 md:rounded-3xl lg:mt-12 mb-12 mt-16">
      <section>
        <div class="container max-w-screen-xl mb-10 lg:px-20">
          <nuxt-img placeholder class="mb-10 w-16 inline-block -mt-36" src="/images/samples/logo-badge.svg" alt="No Churn" />
          <h2 class="text-3xl md:text-4xl font-semibold text-brand-black mb-6">
            Your <span class="text-brand-green">customer-obsessed team</span> can spin up our modern payment recovery system
          in minutes.
          </h2>
          <p class="text-xl md:text-3xl font-medium text-brand-brown">
            When you lose revenue from people who actively <i>want</i> to pay you,
          <span class="text-brand-black font-semibold">your business shrinks along with your reputation</span>. But it's not a problem you
          created. Banks, credit card companies, and their opaque policies are causing
          <span class="text-brand-black font-semibold">up to 40% of your churn</span>.
          </p>
        </div>
      </section>

       Solution 
      <section>
        <div class="container max-w-screen-xl mt-18 lg:px-20">
          <p class="text-xl md:text-3xl font-medium text-brand-brown">
            So what do you do? You're not going to become a payment recovery expert. And why should you?
            <span class="font-semibold text-brand-black">
            Leave it to us</span>. Our modern payment recovery platform&mdash;leveraging machine
          learning and our churn expertise&mdash;keeps your customer accounts in good standing.
          </p>
        </div>
      </section>
    </main>
  -->


    <!-- Images Section -->
    <div>  <!-- class="mt-32" -->
      <div class="-my-4 flex justify-center gap-5 overflow-hidden py-4 sm:gap-8">
        <!-- 
        <div class="relative aspect-[9/10] w-44 flex-none overflow-hidden rounded-xl bg-zinc-100 dark:bg-zinc-800 sm:w-72 sm:rounded-2xl rotate-2">
          <img class="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        </div>
        -->
        <div class="relative w-96 flex-none -rotate-2">
          <img 
          src="/images/samples/features/reactivations/showcase-1.jpg"
          class="w-[440px]" 
          loading="lazy" 
          />        
        </div>
        <div class="relative flex-none rotate-2">
          <img 
          src="/images/samples/features/reactivations/showcase-2.jpg"
          class="w-[440px]" 
          loading="lazy" 
          />
        </div>
        <div class="relative flex-none -rotate-2">
          <img 
          src="/images/samples/features/reactivations/showcase-3.jpg"
          class="w-[440px]" 
          loading="lazy" 
          />      
        </div>
        <!-- 
        <div class="relative aspect-[9/10] w-44 flex-none overflow-hidden rounded-xl bg-zinc-100 dark:bg-zinc-800 sm:w-72 sm:rounded-2xl -rotate-2">
          <img class="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        </div>
        -->
      </div>
    </div>


    <!--  Alternating TUI -->
    <template>
      <div class="relative bg-white pt-32 overflow-hidden">
        <div class="relative">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-16 lg:max-w-none lg:mx-0 lg:px-0">
              <div>
                <div class="uppercase tracking-widest text-sm font-semibold text-brand-purple">
                  Address Why Customers Left
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-semibold text-brand-black">
                    Leverage your customers' cancellation reason to craft the perfect campaign
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    Every one of your customers left for a reason. Use those reasons as the foundation of your Reactivation campaigns to address why they left and how you resolved their objections. Then sit back and watch your MRR grow. 
                  </p>
                  <div class="mt-6">
                    <a
                      href="/pricing/"
                      class="inline-flex px-4 py-2 border border-transparent text-base font-semibold rounded-md shadow-sm text-white bg-brand-blue hover:bg-brand-blue-700"
                    >
                      Get Started
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div class="mt-12 sm:mt-16 lg:mt-0">
              <div class="pl-4 -mr-48 sm:pl-6 md:-mr-16 lg:px-0 lg:m-0 lg:relative lg:h-full">
                <nuxt-img
                  loading="lazy"
                  placeholder
                  class="w-full  lg:absolute lg:left-0 lg:h-full lg:w-auto lg:max-w-none"
                  src="/images/samples/features/reactivations/feature-1.jpg"
                  alt="Cancellation Reason Campaign Targeting"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="mt-24">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-32 lg:max-w-none lg:mx-0 lg:px-0 lg:col-start-2">
              <div>
                <div class="uppercase tracking-widest text-sm font-semibold text-brand-purple">
                  Speak to Your Ideal Customer
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-semibold text-brand-black">
                    Reactivate only your best customers with Customer Health targeting 
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    When paired with <a href="/feature/customer-health">Customer Health</a>, your Reactivation campaigns will be unstoppable. Churnkey determines your best customers and remembers how they felt when they cancelled. When you're ready to invite them back, it's just a few clicks to target them.
                  </p>
                  <div class="mt-6">
                    <a
                      href="/pricing/"
                      class="inline-flex px-4 py-2 border border-transparent text-base font-semibold rounded-md shadow-sm text-white bg-brand-blue hover:bg-brand-blue:600"
                    >
                      Get Started
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div class="mt-12 sm:mt-16 lg:mt-0 lg:col-start-1">
              <div class="pr-4 -ml-48 sm:pr-6 md:-ml-16 lg:px-0 lg:m-0 lg:relative lg:h-full">
                <nuxt-img
                  loading="lazy"
                  placeholder
                  class="w-full lg:absolute lg:right-0 lg:h-full lg:w-auto lg:max-w-none"
                  src="/images/samples/features/reactivations/feature-2.jpg"
                  alt="Customer Health Targeting"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="relative">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24 pt-16">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-16 lg:max-w-none lg:mx-0 lg:px-0">
              <div>
                <div class="uppercase tracking-widest text-sm font-semibold text-brand-purple">
                  Reactivation Segmentation
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-semibold text-brand-black">
                    Reactivation campaigns aren't all-or-nothing or one-size-fits-all
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    That's why you can create unlimited Reactivation segments for every campaign you'd like to run. Mix and match by timing, cancellation reason, customer health, sentiment, plans, and so much more. Create and deploy in minutes.
                  </p>
                  <div class="mt-6">
                    <a
                      href="/pricing/"
                      class="inline-flex px-4 py-2 border border-transparent text-base font-semibold rounded-md shadow-sm text-white bg-brand-blue hover:bg-brand-blue-700"
                    >
                      Get Started
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div class="mt-12 sm:mt-16 lg:mt-0">
              <div class="pl-4 -mr-48 sm:pl-6 md:-mr-16 lg:px-0 lg:m-0 lg:relative lg:h-full">
                <nuxt-img
                  loading="lazy"
                  placeholder
                  class="w-full lg:absolute lg:left-0 lg:h-full lg:w-auto lg:max-w-none"
                  src="/images/samples/features/reactivations/feature-3.jpg"
                  alt="Reactivation Segmentation"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="mt-24">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-32 lg:max-w-none lg:mx-0 lg:px-0 lg:col-start-2">
              <div>
                <div class="uppercase tracking-widest text-sm font-semibold text-brand-purple">
                  Messaging Personalization
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-semibold text-brand-black">
                    All the variables you need to write powerful campaigns
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    Every Reactivation campaign message can be customized to be as personal as possible. Churnkey offers a slew of powerful variables out of the box&mdash;but you can pipe in your own custom attributes with ease.
                  </p>
                  <div class="mt-6">
                    <a
                      href="/pricing/"
                      class="inline-flex px-4 py-2 border border-transparent text-base font-semibold rounded-md shadow-sm text-white bg-brand-blue hover:bg-brand-blue:600"
                    >
                      Get Started
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div class="mt-12 sm:mt-16 lg:mt-0 lg:col-start-1">
              <div class="pr-4 -ml-48 sm:pr-6 md:-ml-16 lg:px-0 lg:m-0 lg:relative lg:h-full">
                <nuxt-img
                  loading="lazy"
                  placeholder
                  class="w-full lg:absolute lg:right-0 lg:h-full lg:w-auto lg:max-w-none"
                  src="/images/samples/features/reactivations/feature-4.jpg"
                  alt="Live Variables for Personalized Campaigns"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="relative">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24 pt-16">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-16 lg:max-w-none lg:mx-0 lg:px-0">
              <div>
                <div class="uppercase tracking-widest text-sm font-semibold text-brand-purple">
                  One-Click Reactivation
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-semibold text-brand-black">
                    No passwords, no logging in: reactivate your customer with just one click
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    With just one tap or click your customers will apply your offer to their account and immediately reactivate their subscription. And it all happens on our optimized Reactivation flow that's white-labeled under your brand. So there's nothing for you to manage except your increased revenue.
                  </p>
                  <div class="mt-6">
                    <a
                      href="/pricing/"
                      class="inline-flex px-4 py-2 border border-transparent text-base font-semibold rounded-md shadow-sm text-white bg-brand-blue hover:bg-brand-blue-700"
                    >
                      Get Started
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div class="mt-12 sm:mt-16 lg:mt-0">
              <div class="pl-4 -mr-48 sm:pl-6 md:-mr-16 lg:px-0 lg:m-0 lg:relative lg:h-full">
                <nuxt-img
                  loading="lazy"
                  placeholder
                  class="w-full lg:absolute lg:left-0 lg:h-full lg:w-auto lg:max-w-none"
                  src="/images/samples/features/reactivations/feature-5.jpg"
                  alt="One-Click Reactivation Flows"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="mt-24">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-32 lg:max-w-none lg:mx-0 lg:px-0 lg:col-start-2">
              <div>
                <div class="uppercase tracking-widest text-sm font-semibold text-brand-purple">
                  Reactivation Metrics Suite
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-semibold text-brand-black">
                    The Reactivation performance metrics you need
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    Churnkey makes it easy to track reactivated revenue and the performance of every campaign. So you'll understand which segments, language, and calls-to-action peform best without having to manage unreliable integrations or unruly spreadsheets.  
                  </p>
                  <div class="mt-6">
                    <a
                      href="/pricing/"
                      class="inline-flex px-4 py-2 border border-transparent text-base font-semibold rounded-md shadow-sm text-white bg-brand-blue hover:bg-brand-blue:600"
                    >
                      Get Started
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div class="mt-12 sm:mt-16 lg:mt-0 lg:col-start-1">
              <div class="pr-4 -ml-48 sm:pr-6 md:-ml-16 lg:px-0 lg:m-0 lg:relative lg:h-full">
                <nuxt-img
                  loading="lazy"
                  placeholder
                  class="w-full lg:absolute lg:right-0 lg:h-full lg:w-auto lg:max-w-none"
                  src="/images/samples/features/reactivations/feature-6.jpg"
                  alt="Churnkey Payment Recovery Exclusion Lists"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>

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

    <!-- Feature Matrix-->

    <FeatureGrid />

    <!-- End Feature Matrix -->


    <div class="container max-w-screen-xl mt-24 mb-16 lg:px-36 text-center">
      <p class="text-3xl md:text-4xl font-semibold mb-12">
        Everything Churnkey does for you...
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
import Testimonial from '@/components/UI/Testimonial.vue';
import FeatureGrid from '@/components/UI/FeatureGrid.vue';

const meta = {
  title: `Reactivation and Winback Campaigns: Bring back cancelled customers | Churnkey`,
  description: 'With Reactivations, revive old customers at a fraction of the cost of new customers. Automatically.',
  image: 'https://churnkey.co/img/og-img-2024.jpg',
};

export default {
  name: 'ExampleProduct',
  components: {
    CallToAction,
    Features,
    Testimonial,
    FeatureGrid,
  },
  data() {
    return {
      activeFaq: [],
      showMoreFeatures: false,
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
