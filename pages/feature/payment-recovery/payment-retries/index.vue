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
              Payment Retries
            </h1>
            <h2 class="text-4xl md:text-5xl font-semibold text-brand-black my-5 leading-tight">
              Do you have complete confidence in your payment retries performance? 
            </h2>
            <h3 class="mt-4 pb-8 text-2xl font-medium text-brand-brown max-w-screen-lg mx-auto">
              Churnkey's Precision Retries recover maximum revenue from failed payments while preserving your hard-earned reputation.
            </h3>
            <div class="sm:flex sm:justify-center lg:justify-start">
              <div class="rounded-md shadow">
                <a
                  href="/pricing/?for=dunning"
                  class="cursor-pointer w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-semibold rounded-md text-white bg-brand-blue hover:bg-brand-blue-700 md:py-4 md:text-lg md:px-10"
                >
                  Recover Payments
                  <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" /> </span>
                </a>
              </div>
              <div class="mt-3 rounded-md shadow sm:mt-0 sm:ml-3 pointer">
                <a
                href="/schedule-a-demo/"
                  class="cursor-pointer w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-semibold rounded-md  bg-white hover:bg-gray-50 md:py-4 md:text-lg md:px-10"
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
                    Recover up to 89% of failed payments
                  </div>
                  <div class="mt-2">
                    <span class="text-brand-green">
                      <font-awesome-icon :icon="['fas', 'check']" class="mr-2" />
                    </span>
                    See immediate ROI on day one
                  </div>
                  <div class="mt-2">
                    <span class="text-brand-green">
                      <font-awesome-icon :icon="['fas', 'check']" class="mr-2" />
                    </span>
                    Optimized with machine learning
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="pl-0 lg:pl-4 xl:w-1/2 lg:w-2/5 xl:px-0 xl:m-0 lg:relative">
            <nuxt-img
              class="hidden xl:inline xl:absolute xl:top-10 xl:w-[48rem]"
              src="/images/samples/features/failed-payments/retry-hero.png"
              alt="Payment Retries"
            />
            <nuxt-img
              loading="lazy"
              placeholder
              class="hidden xl:hidden lg:inline lg:absolute lg:w-[760px] lg:right-2 lg:top-0"
              src="/images/samples/features/failed-payments/retry-hero-sm.png"
              alt="Payment Retries"
            />
            <nuxt-img
              loading="lazy"
              placeholder
              class="inline-block lg:hidden w-full mx-auto px-10"
              src="/images/samples/features/failed-payments/retry-hero.png"
              alt="Payment Retries"
            />
          </div>
        </div>
      </section>
    </div>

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

    <!-- Logocloud -->
    <div class="container max-w-screen-xl text-center mt-20">
      <p class="text-xl text-brand-black font-semibold uppercase tracking-widest">
        Handling these decline codes <span class="text-brand-green">so you don't have to</span>...
      </p>
    </div>

    <div class="w-full overflow-hidden font-semibold tracking-wide uppercase">
      <div class="companies__scroll flex w-screen items-center my-12">
        <div>Decline Code 61</div>
        <div>Host Code 05</div>
        <div>Debit Code 57</div>
        <div>PMCR 58</div>
        <div>General Decline 2A</div>
        <div>2000 Do Not Honor</div>
        <div>20006 Decline</div>
        <div>Error 93</div>
        <div>Host Code 63</div>
        <div>SEC Violation 63</div>
        <div>Decline Code 61</div>
        <div>Host Code 05</div>
        <div>Debit Code 57</div>
        <div>PMCR 58</div>
        <div>General Decline 2A</div>
        <div>2000 Do Not Honor</div>
        <div>20006 Decline</div>
        <div>Error 93</div>
        <div>Host Code 63</div>
        <div>Reject Code 70</div>
        <div>Decline Code 61</div>
        <div>103 Code Meaning</div>
        <div>Debit Code 57</div>
        <div>Error Code -21</div>
        <div>General Decline 2A</div>
        <div>2000 Do Not Honor</div>
        <div>20006 Decline</div>
        <div>Error 93</div>
        <div>Host Code 63</div>
        <div>SEC Violation 63</div>
      </div>
    </div> 

    <!-- Problem -->
    <main class="lg:relative bg-[#FCF7F3] max-w-6xl mx-auto py-20 md:rounded-3xl lg:mt-16 mb-12 mt-20">

      <section>
        <div class="container max-w-screen-xl mb-10 lg:px-20">
          <nuxt-img placeholder class="mb-10 w-16 inline-block -mt-36" src="/images/samples/logo-badge.svg" alt="No Churn" />
          <h2 class="text-3xl md:text-4xl font-semibold text-brand-black mb-6">
            Maintain your reputation <span class="text-brand-green">with both banks and customers</span> &mdash; while improving your payment recovery rate &mdash; with our Precision Payment Retries.
          </h2>
          <p class="text-xl md:text-3xl font-medium text-brand-brown">
            We take into account a wide variety of factors like <span class="text-brand-black font-semibold">time of day, card type, location, and so much more</span> to retry your customer's payment method when it has the highest probability of succeeding. Precision Retries retry just the <span class="text-brand-black font-semibold"></span>right amount at the right time for the right decline codes</span>. For everything else that requires customer intervention, <span class="text-brand-black font-semibold"><a href="../payment-recovery/dunning-campaigns">we've got you covered</a> with omnichannel dunning campaigns</span>.
          </p>
        </div>
      </section>
      <!-- Solution -->
      <section>
        <div class="container max-w-screen-xl mt-18 lg:px-20">
          <p class="text-xl md:text-3xl font-medium text-brand-brown">
            But we believe you shouldn't bother your customers when it's not necessary. 
            <span class="font-semibold text-brand-black">
            Leave it to us</span>. Because your business deserves a retries strategy that quietly improves your revenue while preserving your reputation.
          </p>
        </div>

        <!-- Transition & Overview -->
        <div class="container max-w-screen-xl mt-20 md:visible text-center">
          <h2 class="text-2xl font-semibold text-left text-brand-black">
            It's all part of our Payment Recovery suite...
          </h2>
          <div class="mt-8 max-w-2xl lg:max-w-none">
            <dl class="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
              <div class="flex flex-col text-left">
                <dt class="text-base font-semibold leading-">
                  <div class="mb-6 flex h-10 w-10 rounded-lg">
                    <img src="~/static/images/brand/nav-retries.svg" />
                  </div>
                  Precision Retries
                </dt>
                <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
                  <p class="flex-auto">
                    Optimized retry schedules and tactics enhanced by machine learning and adapted for your business' bespoke needs. Works effectively with banks without customer intervention.
                  </p>
                </dd>
              </div>
              <div class="flex flex-col text-left">
                <dt class="text-base font-semibold leading-7 text-brand-black">
                  <div class="mb-6 flex h-10 w-10 rounded-lg">
                    <img src="~/static/images/brand/nav-campaigns.svg" />
                  </div>
                  Omnichannel Campaigns
                </dt>
                <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
                  <p class="flex-auto">
                    When retries can't solve a failed payment, Churnkey's omnichannel infrastructure gets to work across every possible channel, segmented in every possible way.
                  </p>
                  <p class="mt-6">
                    <a href="../payment-recovery/dunning-campaigns/" class="text-base font-semibold leading-7 "
                      >Learn more <span aria-hidden="true">→</span></a
                    >
                  </p>
                </dd>
              </div>
              <div class="flex flex-col text-left">
                <dt class="text-base font-semibold leading-7 text-brand-black">
                  <div class="mb-6 flex h-10 w-10 rounded-lg">
                    <img src="~/static/images/brand/nav-wall.svg" />
                  </div>
                  Payment Recovery Wall
                </dt>
                <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
                  <p class="flex-auto">
                    When retries and campaigns aren't enough, deploy in-app messaging to prevent usage in past-due accounts. Completely configurable, intelligent, and tasteful.
                  </p>
                  <p class="mt-6">
                    <a href="../payment-recovery" class="text-base font-semibold leading-7 "
                      >Learn more <span aria-hidden="true">→</span></a
                    >
                  </p>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </main>


    <!--  Alternating TUI -->
    <template>
      <div class="relative bg-white pt-16 overflow-hidden">
        <div class="relative">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-16 lg:max-w-none lg:mx-0 lg:px-0">
              <div>
                <div class="uppercase tracking-widest text-sm font-semibold text-brand-purple">
                  A Unique Take on Retries
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-semibold text-brand-black">
                    Precision Retries: driven by decline codes—and a whole lot more...
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    You only get a handful of attempts to retry a credit or debit card, so you've got to use them wisely. We group retry attempts by decline type (hard vs. soft), intelligently getting to work on codes for insufficient funds, try again later, and others. Hard declines automatically get handled by our <a href="../payment-recovery/dunning-campaigns">powerful campaign infrastructure</a>. 
                  </p>
                  <div class="mt-6">
                    <a
                      href="/pricing/?for=dunning"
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
                  src="/images/samples/features/failed-payments/precision-retries.jpg"
                  alt="Precision Retries"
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
                  Leveraging Our Vast Dataset
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-semibold text-brand-black">
                    Optimized with benchmark data and machine learning for optimal performance
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    Our machine learning models learned from tens of millions of transactions to identify the most effective retry strategies. This means we can pinpoint the optimal times and frequencies for retrying failed payments, maximizing your recovery rate. By leveraging this data-driven approach, we ensure that you're not just retrying payments, but doing so in the most intelligent and efficient way possible.
                  </p>
                  <div class="mt-6">
                    <a
                      href="/pricing/?for=dunning"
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
                  src="/images/samples/features/failed-payments/retries.svg"
                  alt="Resolve payment failures"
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
                  An Answer to Hard Declines
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-semibold text-brand-black">
                    Retries backed up by effective dunning campaigns when it’s needed
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    Sometimes a more personal touch is needed. That's why we've designed our <a href="../payment-recovery/dunning-campaigns">dunning campaigns</a> to complement our automated retry system. These carefully crafted email sequences reach out to customers when automated retries haven't succeeded or the decline code makes it difficult to recover with Retries along.
                  </p>
                  <div class="mt-6">
                    <a
                      href="/pricing/?for=dunning"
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
                  src="/images/samples/features/failed-payments/customization.png"
                  alt="Deepen Customer Trust"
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
                  Clear Metrics
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-semibold text-brand-black">
                    Track recovered revenue, failed payment reasons, campaign progress, and more
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    You'll always have the right data at your fingertips in real-time so you can make the most relevant decisions. Debit cards failing more often? Campaign underperforming? You'll know right away so you can act quickly for your business.
                  </p>
                  <div class="mt-6">
                    <a
                      href="/pricing/?for=dunning"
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
                  src="/images/samples/features/failed-payments/chaos.png"
                  alt="Resolve payment failures"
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
        On any given day, we have a few dozen subscriptions with failing payments. It could be a full-time job for someone to follow up with all these customers. Luckily, Churnkey takes care of it for us. In a typical month, Churnkey recovers over $20k in revenue and saves over 200 customers from churning. It definitely pays for itself.

        <template v-slot:author>
          Reilly Chase
        </template>
        <template v-slot:title>
          CEO of HostiFi
        </template>
      </Testimonial>
    </section>

    <!-- Feature Matrix-->

    <FeatureGrid />

    <!-- End Feature Matrix -->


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
  title: `Failed Payment Retries | Churnkey`,
  description: "Churnkey's ML-enriched payment retries help companies recover maximum revenue from failed payments.",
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
