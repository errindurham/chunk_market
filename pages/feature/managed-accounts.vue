<template>
  <div>
    <div class="relative">
      <!-- Hero -->
      <section class="relative pt-10">
        <div class="mx-auto max-w-screen-2xl w-full pt-0 pb-0 lg:pb-8 text-center lg:text-left lg:flex">
          <div class="xl:w-1/2 lg:w-3/5 xl:pl-16 px-8 md:px-12 xl:pt-12">
            <p class="text-md font-semibold text-brand-red">
              <nuxt-img
                loading="lazy"
                placeholder
                class="w-5 align-middle mr-2 -mt-1 inline"
                src="/images/samples/features/cancel-flows/sub-brand.svg"
              />
              Boost Revenue With Zero Effort
            </p>
            <h1 class="text-4xl md:text-5xl font-semibold text-brand-black my-5 leading-tight">
              Are you ready to solve your churn problem, but just don't have the bandwidth?
            </h1>
            <h2 class="mt-4 pb-8 text-2xl font-medium text-brand-brown max-w-screen-lg mx-auto">
              Improve retention without the time sink. You've got other things to do. Just install Churnkey with our
              help and we'll take it from there.
            </h2>
            <div class="sm:flex sm:justify-center lg:justify-start">
              <div class="rounded-md shadow">
                <a
                  href="https://app.churnkey.co/register"
                  class="cursor-pointer w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-semibold rounded-md text-white bg-brand-blue hover:bg-brand-blue-700 md:py-4 md:text-lg md:px-10"
                >
                  Do This For You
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
            <nuxt-img
              class="hidden xl:inline xl:absolute xl:top-10 xl:right-4 xl:w-[48rem]"
              src="/images/samples/features/white-glove/white-glove-hero-xl.png"
              alt="Cancel Flow"
            />
            <nuxt-img
              loading="lazy"
              placeholder
              class="hidden xl:hidden lg:inline lg:absolute lg:w-[760px] lg:right-0 lg:-top-10"
              src="/images/samples/features/white-glove/white-glove-hero.png"
              alt="Cancel Flow"
            />
            <nuxt-img
              loading="lazy"
              placeholder
              class="inline-block lg:hidden mt-4 mx-auto px-10"
              src="/images/samples/features/white-glove/white-glove-hero-sm.png"
              alt="Cancel Flow"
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

    <!-- Testimonial -->
    <!-- <section class="">
      <Testimonial image="/images/people/textedly-headshot.png">
        Churn happens. It doesn't mean I need to dwell on it. Churnkey is my trusted retention partner and the results
        are better than I thought possible.

        <template v-slot:author>
          James, <br />
          Co-founder of Textedly
        </template>
      </Testimonial>
    </section>
    -->

    <!--Preamble -->
    <div class="container max-w-screen-xl mt-8 mb-16 lg:px-36">
      <p class="md:text-4xl text-2xl font-semibold">
        With a blend of machine learning and the work of our churn experts,
        <span class="text-brand-green">we'll create, deploy, manage, and tune your retention efforts</span> to maximize
        boosted revenue and customer happiness. Our elite team of churn experts, enabled by cutting-edge tech, tackles
        your retention problem head on. Offered for affordable plans designed to guarantee ROI, we'll set churn goals
        together and check in with your team bi-weekly to report on progress and tune strategy.
      </p>
    </div>

    <div class="container text-center">
      <nuxt-img loading="lazy" placeholder class="inline mt-4 mb-12" src="/images/brand/squiggle.svg" />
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
  title: `Customer Retention and Churn Reduction Done For You | Churnkey`,
  description:
    'With a blend of machine learning and the work of our churn experts, we create, deploy, manage, and tune your retention programs.',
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
