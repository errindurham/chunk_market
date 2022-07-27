<template>
  <div>
    <div class="bg-brand-sand relative">
      <!-- Feature navigation -->
      <div class="hidden md:block">
        <nuxt-link
          to="/feature/cancel-flows"
          class="bg-brand-dark-sand text-brand-brown absolute top-40 left-0 p-4 rounded-r-lg"
        >
          <font-awesome-icon :icon="['fas', 'arrow-left']" class="mr-1" />
          Prev
        </nuxt-link>

        <nuxt-link
          to="/feature/cancellation-insights"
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
              Don't Lose Customers to Payment Failures
            </p>

            <h2 class="font-bold text-3xl text-brand-black sm:text-4xl lg:text-5xl">
              Are you losing revenue because of credit card payment failures?
            </h2>

            <p class="mt-4 mb-8 text-2xl text-brand-brown mx-auto font-medium leading-loose">
              Get paid before it's too late, without having to become a payment recovery expert. Optimized by AI models, ready to go in minutes.  
            </p>

            <a href="https://app.churnkey.co/register">
              <ck-button size="lg" class="max-w-full text-center text-xl font-semibold">
                Keep More Customers &nbsp;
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
              <img :src="require(`~/assets/images/samples/features/feature-dynamic-offers.svg`)" />
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Testimonial -->
    <section class="-mt-16">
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

    <!-- Example Content With an Image -->
    <div class="container max-w-screen-xl mt-8 mb-16 lg:px-36">
      <p class="md:text-4xl text-2xl font-semibold">
        Credit card failures are a significant source of your overall churn &mdash; <span class="text-brand-purple">20-30% of cancellations</span> &mdash; so it's an obvious focus area to improve retention. That's why a modern subscription business like yours needs Churnkey Payment Recovery. 
      </p>
      <p class="md:text-4xl mt-8 text-2xl font-semibold">
        But you don't have time to become payment recovery experts. Leave that to us. Using machine learning and years of experience, we work with your customers on your behalf to keep their accounts in good standing. Personalized communication, seamless integration with your payment system, and intelligent payment optimization means happier customers.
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
        <span class="text-brand-purple"
          >you can offer something that would work better for them (and better for your business)</span
        >. Calculate the best deal in real time, based on factors like lifetime value, subscription tier, and more.
      </p>
      <p class="md:text-4xl text-2xl mt-8 font-semibold text-brand-black">
        Churnkey exists to make your subscription business more money. And we know it works. On average, <span class="text-brand-green">our customers extend LTV by over 26%</span>. So if you want to
        run a healthier subscription business, let’s begin. We're already protecting over $240 million in ARR.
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
        All the things you can do with Churnkey...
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
  title: `Free AI-Driven Failed Payment Recovery That Lowers Involuntary Churn  | Churnkey`,
  description: 'Focus on building your business. We handle failed payments for you.',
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
