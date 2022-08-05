<template>
  <div>
        <div class="relative">
      <!-- Hero -->
      <section class="relative pt-10">
        <div class="mx-auto max-w-screen-2xl w-full pt-0 pb-0 lg:pb-20 text-center lg:text-left lg:flex">
          <div class="xl:w-1/2 lg:w-3/5 xl:pl-16 px-8 md:px-12 xl:pt-12">
            <p class="text-md font-semibold text-brand-red">
              <img
                class="w-5 align-middle mr-2 -mt-1 inline"
                :src="require(`~/assets/images/samples/features/cancel-flows/sub-brand.svg`)"
              />
              Analyze Customer Feedback & Sentiment At Scale
            </p>
            <h1 class="text-4xl md:text-5xl font-semibold text-brand-black my-5 leading-tight">
              Collected customer feedback, but have no idea what to do with it?
            </h1>
            <h2 class="mt-4 pb-8 text-2xl font-medium text-brand-brown max-w-screen-lg mx-auto">
              Get endless product ideas without having to hire a team of data scientists. Make natural language processing and years of customer data analysis work for your team, saving you time and informing your product decisions.
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-2">
              <div>
                <a href="https://app.churnkey.co/register">
                  <ck-button size="lg" class="w-full justify-center">
                    <span class="text-lg font-semibold">
                      Start Now
                      <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs"/></span>
                    </span>
                  </ck-button>
                </a>
              </div>
              <div>
                <a @click="scheduleCall"  class="sm:mb-10">
                  <ck-button
                    size="lg"
                    bg="bg-white"
                    color="text-brand-blue"
                    class="text-center text-lg justify-center px-16 w-full"
                  >
                    <span class="text-lg">
                      Talk to Us
                    </span>
                    <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs"/></span>
                  </ck-button>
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
                    Reduce cancellations up to 42%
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
            <img
              class="hidden xl:inline xl:absolute xl:-top-8 xl:w-[670px] xl:right-10"
              :src="require(`~/assets/images/samples/features/insights-ai/insights-hero-xl.svg`)"
              alt="Cancel Flow"
            />
            <img
              class="hidden xl:hidden lg:inline lg:absolute lg:w-[760px] lg:right-2 lg:top-0"
              :src="require(`~/assets/images/samples/features/failed-payments/dunning-hero-alt-md.png`)"
              alt="Cancel Flow"
            />
            <img
              class="inline-block lg:hidden w-full mx-auto"
              :src="require(`~/assets/images/samples/features/failed-payments/dunning-hero.svg`)"
              alt="Cancel Flow"
            />
          </div>
        </div>
      </section>
    </div>

    <!-- Example Content With an Image -->
    <div class="container max-w-screen-xl mt-8 mb-16 lg:px-36">
      <p class="md:text-4xl text-2xl font-semibold">
        Customer-driven products mean that your customer is the source of truth. And we all know that customers who
        decide to leave your product carry the most raw, honest feedback. But collecting, reviewing, categorizing, and
        acting on it is such a slog — especially when you're scaling quickly.
      </p>
      <p class="md:text-4xl text-2xl font-semibold mt-6">
        That's why we'll collect, sort, and automatically analyze every bit of qualitative feedback you get. It's an
        essential complement to the quantitative data and reveals areas where your product is worthy of praise, where
        it's technically broken, and all the ways people might feel like you're not delivering value. All this. Without
        a data scientist.
      </p>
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
