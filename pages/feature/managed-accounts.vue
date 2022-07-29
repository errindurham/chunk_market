<template>
  <div>
    <div class="bg-brand-sand relative">
      <!-- Feature navigation -->
      <div class="hidden md:block">
        <nuxt-link
          to="/feature/customer-insights-ai"
          class="bg-brand-dark-sand text-brand-brown absolute top-40 left-0 p-4 rounded-r-lg"
        >
          <font-awesome-icon :icon="['fas', 'arrow-left']" class="mr-1" />
          Prev
        </nuxt-link>

        <nuxt-link
          to="/feature/integrations"
          class="bg-brand-dark-sand text-brand-brown absolute top-40 right-0 p-4 rounded-l-lg"
        >
          Next
          <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-1" />
        </nuxt-link>
      </div>

      <!-- Hero Content -->
      <div class="pt-12 sm:pt-16 lg:pt-20">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center">
            <p class="text-xl text-brand-red font-semibold">
              Boost Revenue With Zero Effort
            </p>

            <h2 class="font-bold text-3xl text-brand-black sm:text-4xl lg:text-5xl">
              You've got other things to do. Just install Churnkey and we'll take it from there.
            </h2>

            <p class="mt-4 mb-8 text-2xl text-brand-brown max-w-3xl mx-auto font-medium leading-relaxed">
              With a blend of machine learning and the work of our churn experts, we'll create, deploy, manage, and tune
              your retention programs to maximize boosted revenue and customer happiness.
            </p>

            <a href="https://app.churnkey.co/register">
              <ck-button size="lg" class="max-w-full text-center text-xl font-semibold">
                Just Do It For Me &nbsp;
                <span class="animate-arrow">
                  <font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
                </span>
              </ck-button>
            </a>
          </div>
        </div>
      </div>

      <!-- Video / Screenshot -->
      <div class="mt-8 bg-white sm:mt-12">
        <div class="relative">
          <div class="absolute inset-0 h-1/2 bg-brand-sand"></div>
          <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="max-w-lg mx-auto rounded-lg overflow-hidden lg:max-w-none lg:flex justify-center">
              <img width="100%" :src="require(`~/assets/images/samples/feature-hero-white-glove.svg`)" />
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Testimonial -->
    <section class="">
      <Testimonial :image="require(`~/assets/images/people/textedly-headshot.png`)">
        Churn happens. It doesn't mean I need to dwell on it. Churnkey is my trusted retention partner and the results
        are better than I thought possible.

        <template v-slot:author>
          James, <br />
          Co-founder of Textedly
        </template>
      </Testimonial>
    </section>

    <!-- Example Content With an Image -->
    <div class="container max-w-screen-xl mt-8 mb-16 lg:px-36">
      <p class="md:text-4xl text-2xl font-semibold">
        Cancel buttons are blunt instruments. And they're capping your SaaS' growth. Why suppress your long-term growth
        when you have Churnkey? Every cancellation attempt is an opportunity to craft a better relationship with your
        customer. When you do that, you'll build a bigger SaaS business. Here’s how 👇
      </p>
    </div>

    <!-- Temporary 'How It Works' -->
    <div class="container max-w-screen-xl pb-4 my-20 bg-brand-sand lg:rounded-3xl font-medium">
      <div class="container text-center max-w-6xl pt-12">
        <p class="text-xl md:text-2xl text-center font-semibold pb-4">
          Connect your payment provider and plug Churnkey into your cancel button.
        </p>
        <p class="text-lg md:text-xl text-center leading-normal">
          We support Stripe, Braintree, Chargebee, and Paddle &mdash; with more always being added.
        </p>

        <img class="inline mt-8 mb-12" :src="require(`~/assets/images/brand/squiggle.svg`)" />
      </div>

      <div class="container max-w-6xl">
        <div class="md:grid md:grid-cols-5 text-xl">
          <div class="col-span-2 mb-26">
            <img class="min-w-full" :src="require(`~/assets/images/samples/cancel-start-large.svg`)" />

            <p class="text-lg md:text-xl">
              When a customer attempts to cancel their subscription, your custom-built Churnkey flow launches.
            </p>
          </div>

          <div class="hidden md:block relative">
            <img
              class="min-w-full absolute -ml-4 top-24"
              style="width: 120%; max-width: none !important"
              :src="require(`~/assets/images/brand/connector-cancel-to-offer.svg`)"
            />
            <img
              class="w-32 absolute bottom-0 -mb-4 right-4"
              :src="require(`~/assets/images/brand/connector-offer-to-sankey.svg`)"
            />
          </div>

          <div class="col-span-2 mb-12 mt-12 md:mt-32">
            <img class="min-w-full" :src="require(`~/assets/images/samples/personalized-offers.svg`)" />

            <p class="text-lg md:text-xl">
              Personalized offers are dynamically presented based on customer history and the rules you define.
            </p>
          </div>

          <div class="col-span-5 hidden md:block">
            <img class="min-w-full" :src="require(`~/assets/images/samples/combo-how-it-works-end.svg`)" />
          </div>

          <div class="col-span-3 mb-12 md:-mt-20 lg:-mt-28 xl:-mt-32 md:pr-20">
            <img class="md:hidden min-w-full" :src="require(`~/assets/images/samples/partial-sankey-small.svg`)" />

            <p class="text-lg md:text-xl">
              Track your reduced churn, the customers you’ve won back, which offers perform best, why customers leave,
              and more. See who's thinking of leaving and which cohorts are more or less receptive to certain offers.
            </p>
          </div>

          <div class="col-span-2 mb-12 md:-ml-12">
            <img class="md:hidden min-w-full" :src="require(`~/assets/images/samples/recording-large.svg`)" />

            <p class="text-lg md:text-xl">
              Play back every cancellation session as if you witnessed it real-time.
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Example Content With a Video -->
    <div class="container max-w-screen-xl mt-8 mb-16 lg:px-36">
      <p class="md:text-4xl text-2xl font-semibold">
        Every time a customer hits that cancel button,
        <span class="text-brand-green"
          >you can offer something that would work better for them (and better for your business)</span
        >. Calculate the best deal in real time, based on factors like lifetime value, subscription tier, and more.
      </p>
    </div>

    <!-- Testimonial -->
    <section>
      <Testimonial :image="require(`~/assets/images/people/grant-headshot.png`)">
        No founder wants to think about failed payments or has the time to deal with them. Churnkey stepped up and did
        it for us — setting us up quickly and optimizing everything — so we could focus on what we love to do: ship fast
        and grow faster.

        <template v-slot:author>
          Grant Cooper, <br />
          Co-founder of Cometly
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
  },
  data() {
    return {
      activeFaq: [],
    };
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
