<template>
  <div>
    <div class="bg-brand-sand relative">
      <!-- Hero Content -->
      <div class="pt-12 sm:pt-16 lg:pt-14">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center">
            <img
              class="h-full m-auto max-h-28 mb-4"
              :src="require(`~/assets/images/variants/holiday-2021/gift-icons.svg`)"
            />
            <p class="text-xl text-brand-red font-semibold pb-4">
              2021 Holiday Special
            </p>

            <h2 class="font-bold text-4xl text-brand-black sm:text-4xl lg:text-5xl leading-tight">
              This season, get the gift of lower voluntary churn.
            </h2>

            <p
              class="mt-4 mb-8 text-2xl sm:text-xl lg:text-3xl text-brand-brown max-w-3xl mx-auto font-medium leading-relaxed"
            >
              Use Churnkey’s personalized cancel flows for the rest of 2021, <span class="text-brand-green">free</span>,
              before time runs out.
            </p>
          </div>
        </div>
      </div>

      <!-- Countdown Timer -->
      <div class="relative h-16 sm:h-20 lg:h-24">
        <div class="absolute inset-0">
          <div class="container max-w-screen-xl">
            <div class="mt-2">
              <no-ssr>
                <flip-countdown deadline="2021-12-01 00:00:00"></flip-countdown>
              </no-ssr>
            </div>
            <!-- <img class="h-full m-auto" :src="require(`~/assets/images/variants/holiday-2021/counter-hold.svg`)" /> -->
          </div>
        </div>
      </div>
    </div>

    <div class="container max-w-3xl mt-20 md:visible text-center">
      <a href="https://app.churnkey.co/register?promo=RETAINSEASON">
        <ck-button size="lg" class="max-w-full mr-4 mb-4">
          <span class="px-16 xl:px-4 text-center text-lg font-semibold whitespace-nowrap">
            Lock In Your Gift
            <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs"/></span>
          </span>
        </ck-button>
      </a>
      <p class="text-lg text-brand-brown font-semibold leading-relaxed">
        Use code “<span class="text-brand-green">RETAINSEASON</span>” at checkout. You’ll get 100% off Churnkey for your
        first month.
      </p>
    </div>
    <div class="mt-12 md:mt-20 container max-w-screen-lg mx-auto text-center">
      <div class="flex justify-items-center flex-grow">
        <img class="hidden md:inline flex-grow" :src="require(`~/assets/images/brand/squiggle.svg`)" />
        <span class="px-8 text-brand-brown font-semibold text-xl text-center w-72">Not ready right now?</span>
        <img class="hidden md:inline flex-grow" :src="require(`~/assets/images/brand/squiggle.svg`)" />
      </div>
    </div>
    <div class="mt-8 container max-w-screen-lg mx-auto text-center">
      <black-friday-signup />
    </div>

    <!-- Lights -->
    <img
      class="h-full m-auto max-h-28 mb-4 mt-16"
      :src="require(`~/assets/images/variants/holiday-2021/string-lights.svg`)"
    />

    <!-- Stripe Connect -->
    <section>
      <div class="container max-w-screen-xl mt-24 mb-18 lg:px-40">
        <p class="md:text-4xl text-2xl font-semibold text-brand-black">
          Seasonal churn is already hitting SaaS hard this year. We know, because we have data on tens of thousands of
          customer offboarding sessions. Our data shows an increase in voluntary churn of XX% since last quarter. We
          know that <span class="text-brand-purple">if you want to lower voluntary churn</span>, Churnkey works. That's
          why <span class="text-brand-green">we're giving you Churnkey for free until 2022</span>. Here's how Churnkey
          does it 👇
        </p>
      </div>

      <!-- Testimonial -->
      <template>
        <div class="container max-w-screen-lg mt-12 mb-4 sm:my-12">
          <div class="md:grid grid-cols-4">
            <div class="hidden md:flex justify-center">
              <img
                class="rounded-full h-full max-h-28"
                :src="require(`~/assets/images/people/impeccable-investor-headshot.jpg`)"
              />
            </div>
            <div class="col-span-3 text">
              <p class="text-xl text-brand-black font-semibold">
                Over the last 45 days, I've been able to lower churn by over 40% thanks to Churnkey. I'm surprised my
                churn has dropped that fast.
              </p>
              <div class="flex justify-between items-end mt-6 md:mt-8">
                <img
                  class="hidden rounded-full h-full max-h-28"
                  :src="require(`~/assets/images/people/impeccable-investor-headshot.jpg`)"
                />
                <div class="text-brand-brown font-semibold">
                  Austin Bouley, <br />
                  CEO of Impeccable Investor
                </div>
                <div>
                  <img :src="require(`~/assets/images/brand/quotation-mark.svg`)" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </template>

      <div class="container max-w-screen-xl pb-4 my-20 bg-brand-sand lg:rounded-3xl font-medium">
        <div class="container text-center max-w-3xl pt-12">
          <img class="inline" :src="require(`~/assets/images/brand/stripe-to-churnkey.svg`)" />

          <p class="text-lg md:text-xl text-center">
            Connect Stripe and plug Churnkey into your Cancel button. <br class="hidden md:block" />
            It takes only minutes.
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
    </section>

    <!-- Main content -->
    <section>
      <div class="container max-w-screen-xl my-20 lg:px-36">
        <p class="md:text-4xl text-2xl font-semibold">
          So don’t be a statistic. <span class="text-brand-purple">Higher seasonal churn isn’t inevitable</span>. You
          can lower voluntary churn by up to 42% this season with Churnkey by targeting customers who might be at risk
          of churning. When customers cancel, they'll see
          <span class="text-brand-green">personalized offers that will persuade them</span> to stick around at scale.
          It's a holiday win-win for everyone.
        </p>
      </div>

      <div class="container max-w-screen-xl">
        <div style="position: relative; padding-bottom: 66.66666666666666%; height: 0;">
          <iframe
            class="rounded-3xl"
            src="https://www.youtube.com/embed/qENDLtc8aro"
            style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          ></iframe>
        </div>
      </div>

      <div class="container max-w-screen-xl mt-8 text-center">
        <p class="text-lg md:text-xl text-brand-brown font-semibold">
          Go ahead. Experience a Churnkey cancellation flow all for yourself.
        </p>
      </div>
    </section>

    <!-- Testimonial -->
    <section>
      <Testimonial :image="require(`~/assets/images/people/paperbell-headshot.jpg`)">
        Churnkey pays for itself instantly. Very clever product.

        <template v-slot:author>
          Laura Roeder, <br />
          Founder of Paperbell
        </template>
      </Testimonial>
    </section>

    <logo-divider />

    <!-- Stats -->
    <div class="pt-0 sm:pt-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-4xl mx-auto text-center">
          <h2 class="text-2xl font-bold text-brand-black sm:text-3xl">
            A Typical Churnkey Experience
          </h2>
        </div>
      </div>
      <div class="mt-10 pb-4 bg-white">
        <div class="relative">
          <div class="absolute inset-0 h-1/2"></div>
          <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="max-w-6xl mx-auto">
              <dl class="rounded-lg bg-white sm:grid sm:grid-cols-3">
                <div class="flex flex-col p-6 text-center">
                  <dt class="order-2 mt-2 text-lg leading-6 font-medium text-gray-500">
                    Avg. Voluntary Churn Drop
                  </dt>
                  <dd class="order-1 text-4xl font-semibold text-brand-purple">
                    34%
                  </dd>
                </div>
                <div class="flex flex-col p-6 text-center">
                  <dt class="order-2 mt-2 text-lg leading-6 font-medium text-gray-500">
                    Time to Integrate
                  </dt>
                  <dd class="order-1 text-4xl font-semibold text-brand-purple">
                    25
                    <span class="hidden md:inline">minutes</span>
                    <span class="inline sm:hidden">mins</span>
                  </dd>
                </div>
                <div class="flex flex-col p-6 text-center">
                  <dt class="order-2 mt-2 text-lg leading-6 font-medium text-gray-500">
                    Avg. LTV Increase
                  </dt>
                  <dd class="order-1 text-4xl font-semibold text-brand-purple">
                    26%
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import FlipCountdown from '@/components/UI/FlipCountdown.vue';
import CallToAction from '@/components/UI/CallToAction.vue';
import LogoDivider from '@/components/UI/LogoDivider.vue';
import Testimonial from '@/components/UI/Testimonial.vue';
import BlackFridaySignup from '@/components/UI/BlackFridaySignup.vue';

const meta = {
  title: `Churnkey | Personalized cancel flows for a healthier subscription business`,
  description: `Churnkey handles the heavy lifting for your SaaS's offboarding experience. One line of code cuts churn in minutes thanks to dynamic deals, session recording, insights and more. Book a demo or try it free.`,
  image: 'https://churnkey.co/img/og-image.jpg',
};

export default {
  name: 'Home',
  components: {
    LogoDivider,
    CallToAction,
    Testimonial,
    FlipCountdown,
    BlackFridaySignup,
  },
  data() {
    return {
      email: '',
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
