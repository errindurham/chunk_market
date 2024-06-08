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
              AI Feedback Analysis
            </h1>
            <h2 class="text-4xl md:text-5xl font-semibold text-brand-black my-5 leading-tight">
              Collected customer feedback, but have no idea what to do with it?
            </h2>
            <h3 class="mt-4 pb-8 text-2xl font-medium text-brand-brown max-w-screen-lg mx-auto">
              Get endless product ideas without having to hire a team of data scientists. Make our Insights AI and years
              of customer data analysis work for your team, saving you time and informing your product decisions.
            </h3>
            <div class="sm:flex sm:justify-center lg:justify-start">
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
                    Reduce cancellations up to 51%
                  </div>
                  <div class="mt-2">
                    <span class="text-brand-green">
                      <font-awesome-icon :icon="['fas', 'check']" class="mr-2" />
                    </span>
                    Effortlessly increase customer loyalty
                  </div>
                  <div class="mt-2">
                    <span class="text-brand-green">
                      <font-awesome-icon :icon="['fas', 'check']" class="mr-2" />
                    </span>
                    Extend LTV every month
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="pl-0 lg:pl-4 xl:w-1/2 lg:w-2/5 xl:px-0 xl:m-0 lg:relative">
            <nuxt-img
              class="hidden xl:inline xl:absolute xl:-top-8 xl:w-[670px] xl:right-10"
              src="/images/samples/features/insights-ai/insights-hero-xl.svg"
              alt="Insights AI"
            />
            <nuxt-img
              loading="lazy"
              placeholder
              class="hidden xl:hidden lg:inline lg:absolute lg:w-[760px] lg:right-2 lg:top-0"
              src="/images/samples/features/insights-ai/insights-hero-xl.svg"
              alt="Insights AI"
            />
            <nuxt-img
              loading="lazy"
              placeholder
              class="inline-block lg:hidden w-full mx-auto"
              src="/images/samples/features/cancel-flows/feature-5-alt.svg"
              alt="Insights AI"
            />
          </div>
        </div>
      </section>
    </div>
    <!-- Testimonial -->
    <section class="">
      <Testimonial image="/images/people/reilly-headshot.jpg">
        On any given day, we have a few dozen subscriptions with failing payments. It could be a full-time job for
        someone to follow up with all these customers. Luckily, Churnkey takes care of it for us. In a typical month,
        Churnkey recovers over $20k in revenue and saves over 200 customers from churning. It definitely pays for
        itself.

        <template v-slot:author>
          Reilly Chase
        </template>
        <template v-slot:title>
          CEO of HostiFi
        </template>
      </Testimonial>
    </section>

    <!-- Preamble -->
    <div class="container max-w-screen-xl mt-8 mb-16 lg:px-36">
      <p class="md:text-4xl text-2xl font-semibold">
        Customer-driven products mean that your customer is the <span class="text-brand-purple">source of truth</span>.
        Customers who decide to leave your product carry the most raw, honest feedback. But collecting, reviewing,
        categorizing, and <span class="text-brand-red">acting on it is such a slog</span> — especially when you're
        scaling quickly. See how <span class="text-brand-green">we help your teams level up</span> by automating the
        virtuous cycle of feedback.
      </p>
      <nuxt-img
        loading="lazy"
        placeholder
        class="hidden md:inline w-full mt-4"
        src="/images/samples/features/insights-ai/cycle.png"
      />
      <nuxt-img
        loading="lazy"
        placeholder
        class="inline md:hidden w-full mt-4"
        src="/images/samples/features/insights-ai/cycle-sm.png"
      />
    </div>

    <!--  Alternating TUI -->
    <template>
      <div class="relative bg-white py-12 overflow-hidden">
        <div class="relative mb-16">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-32 lg:max-w-none lg:mx-0 lg:px-0 mt-16">
              <div>
                <div class="uppercase tracking-widest text-sm font-semibold text-brand-purple">
                  Effortless Feedback Sourcing
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-semibold text-brand-black">
                    Source and share product feedback with ease
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    Sourcing helpful customer feedback can be a full time job in and of itself. You need to vet it,
                    categorize it, and send it. Not anymore. Insights AI sifts through your qualitative feedback so you
                    can share with your team and improve your product.
                  </p>
                  <div class="mt-6">
                    <a
                      href="https://app.churnkey.co/register"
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
                  src="/images/samples/features/insights-ai/ai-sourcing.jpg"
                  alt="Benefit from Decades of Research"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="mt-4">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-32 lg:max-w-none lg:mx-0 lg:px-0 lg:col-start-2">
              <div>
                <div class="uppercase tracking-widest text-sm font-semibold text-brand-purple">
                  AI Always Working in the Background
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-semibold text-brand-black">
                    Gain product improvement superpowers without a data scientist
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    Our AI collects, analyzes, and sorts every bit of qualitative feedback you get. It's an essential
                    complement to the quantitative data, revealing areas where your product is worthy of praise, where
                    it's technically broken, and all the ways people might feel like you're not delivering value. All
                    this. Without a data scientist.
                  </p>
                  <div class="mt-6">
                    <a
                      href="https://app.churnkey.co/register"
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
                  src="/images/samples/features/insights-ai/feature-1.png"
                  alt="Always Working in the Background"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="relative">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-16 lg:max-w-none lg:mx-0 lg:px-0 mt-16">
              <div>
                <div class="uppercase tracking-widest text-sm font-semibold text-brand-purple">
                  Best-in-class Visualization
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-semibold text-brand-black">
                    Useful, beautiful data visualization that's accessible to everybody on the team
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    How do you interpret and present qualitative feedback — word clouds? Slides? Written reports? Scrap
                    laborious, outdated methods and let Insights AI present thoughtful, data-driven feedback analysis.
                    Instantly understandable at a glance.
                  </p>
                  <div class="mt-6">
                    <a
                      href="https://app.churnkey.co/register"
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
                  src="/images/samples/features/insights-ai/feature-2.png"
                  alt="Benefit from Decades of Research"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="mt-16">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-32 lg:max-w-none lg:mx-0 lg:px-0 lg:col-start-2">
              <div>
                <div class="uppercase tracking-widest text-sm font-semibold text-brand-purple">
                  Always Learning for You
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-semibold text-brand-black">
                    Insights AI adapts to your business' specific needs to uncover insights that matter
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    Just like your product, feedback shifts and changes over time. Our natural language processing
                    models are always adapting to the raw feedback you receive and reorganizing insights into meaningful
                    categories.
                  </p>
                  <div class="mt-6">
                    <a
                      href="https://app.churnkey.co/register"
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
                  src="/images/samples/features/insights-ai/feature-3.png"
                  alt="Always Learning for You"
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
  title: `Analyze Customer Sentiment At Scale | Churnkey`,
  description: 'Get endless product ideas from AI-driven, automatic customer feedback analysis.',
  image: 'https://churnkey.co/img/og-image-22.jpg',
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
