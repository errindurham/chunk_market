<template>
  <div>
    <div class="bg-brand-sand relative">
      <!-- Hero Content -->
      <div class="pt-12 sm:pt-16 lg:pt-14">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center">
            <nuxt-img
              loading="lazy"
              placeholder
              class="h-full m-auto max-h-28 mb-4"
              src="/images/variants/holiday-2021/gift-icons.svg"
            />
            <p class="text-xl text-brand-red font-semibold pb-4">
              2021 Holiday Special
            </p>

            <h2 class="font-bold text-4xl text-brand-black sm:text-4xl lg:text-5xl leading-snug">
              Our gift to you: higher revenue and lower voluntary churn this season.
            </h2>

            <p class="mt-4 mb-8 text-2xl text-brand-brown max-w-3xl mx-auto font-medium leading-relaxed">
              Lower your SaaS churn and extend your LTV with Churnkey's personalized offboarding flows.
              <span class="text-brand-green">Free for your first month</span>. Get it before time runs out.
            </p>
          </div>
        </div>
      </div>

      <!-- Countdown Timer -->
      <div class="relative h-16 sm:h-20 lg:h-24">
        <div class="absolute inset-0">
          <div class="mx-auto max-w-screen-2xl ">
            <div class="mt-2">
              <no-ssr>
                <flip-countdown deadline="2021-12-01 00:00:00"></flip-countdown>
              </no-ssr>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="container max-w-3xl md:mt-20 mt-12 md:visible text-center">
      <a href="https://app.churnkey.co/register?promo=RETAINSEASON">
        <ck-button size="lg" class="max-w-full m-auto mb-6">
          <span class="text-center text-lg font-semibold">
            Lock In Your Gift
            <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs"/></span>
          </span>
        </ck-button>
      </a>
      <p class="text-lg text-brand-brown font-semibold leading-relaxed">
        Use code “<span class="text-brand-green">RETAINSEASON</span>” at checkout when you go live. You’ll get 100% off
        Churnkey for your first month.
      </p>
    </div>
    <!-- 
      <div class="mt-12 md:mt-20 container max-w-screen-lg mx-auto text-center">
      <div class="flex justify-items-center flex-grow">
        <nuxt-img loading="lazy" placeholder class="hidden md:inline flex-grow" src="/images/brand/squiggle.svg" />
        <span class="px-8 text-brand-black font-semibold text-xl text-center mx-auto w-72">Need a reminder?</span>
        <nuxt-img loading="lazy" placeholder class="hidden md:inline flex-grow" src="/images/brand/squiggle.svg" />
      </div>
    </div>
    -->
    <div class="container max-w-screen-xl text-center">
      <nuxt-img loading="lazy" placeholder class="mt-12 inline" src="/images/brand/squiggle.svg" />
    </div>

    <!-- Reminder Email Cap -->
    <div class="mt-8 container max-w-screen-lg mx-auto text-center">
      <span class="px-8 text-brand-black font-semibold text-xl text-center mx-auto w-72">Need a reminder?</span>
      <p class="text-md text-brand-brown font-medium leading-relaxed pb-4">
        We can send you an email reminder before our deal expires.
      </p>
      <black-friday-signup />
    </div>

    <!-- Lights -->
    <nuxt-img
      loading="lazy"
      placeholder
      class="h-full m-auto max-h-28 mb-4 mt-16 hidden md:block"
      src="/images/variants/holiday-2021/string-lights.svg"
    />

    <!-- Stripe Connect -->
    <section>
      <div class="container max-w-screen-xl mt-24 mb-20 lg:px-40">
        <p class="md:text-4xl text-2xl font-semibold text-brand-black">
          Seasonal churn is already hitting SaaS hard this year. We know, because we have data on tens of thousands of
          customer offboarding sessions.
          <span class="text-brand-purple">Across the board, voluntary churn is already up 14% since last quarter</span>.
          So if you want to lower churn and increase revenue,
          <span class="text-brand-green">Churnkey is the easiest thing you can do</span> to take action. We believe in
          what we do so much that we're giving you 100% off your first month. Here's how Churnkey does it 👇
        </p>
      </div>

      <!-- Testimonial -->
      <template>
        <div class="container max-w-screen-lg mt-12 mb-4 sm:my-12">
          <div class="md:grid grid-cols-4">
            <div class="hidden md:flex justify-center">
              <nuxt-img
                loading="lazy"
                placeholder
                class="rounded-full h-full max-h-28"
                src="/images/people/impeccable-investor-headshot.jpg"
              />
            </div>
            <div class="col-span-3 text">
              <p class="text-xl text-brand-black font-semibold">
                Over the last 45 days, I've been able to lower churn by over 40% thanks to Churnkey. I'm surprised my
                churn has dropped that fast.
              </p>
              <div class="flex justify-between items-end mt-6 md:mt-8">
                <nuxt-img
                  loading="lazy"
                  placeholder
                  class="hidden rounded-full h-full max-h-28"
                  src="/images/people/impeccable-investor-headshot.jpg"
                />
                <div class="text-brand-brown font-semibold">
                  Austin Bouley, <br />
                  CEO of Impeccable Investor
                </div>
                <div>
                  <nuxt-img loading="lazy" placeholder src="/images/brand/quotation-mark.svg" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </template>

      <div class="container max-w-screen-xl pb-4 my-20 bg-brand-sand lg:rounded-3xl font-medium">
        <div class="container text-center max-w-3xl pt-12">
          <nuxt-img loading="lazy" placeholder class="inline" src="/images/brand/stripe-to-churnkey.svg" />

          <p class="text-lg md:text-xl text-center">
            Connect Stripe and plug Churnkey into your Cancel button. <br class="hidden md:block" />
            It takes only minutes.
          </p>

          <nuxt-img loading="lazy" placeholder class="inline mt-8 mb-12" src="/images/brand/squiggle.svg" />
        </div>

        <div class="container max-w-6xl">
          <div class="md:grid md:grid-cols-5 text-xl">
            <div class="col-span-2 mb-26">
              <nuxt-img loading="lazy" placeholder class="min-w-full" src="/images/samples/cancel-start-large.svg" />

              <p class="text-lg md:text-xl">
                When a customer attempts to cancel their subscription, your custom-built Churnkey flow launches.
              </p>
            </div>

            <div class="hidden md:block relative">
              <nuxt-img
                loading="lazy"
                placeholder
                class="min-w-full absolute -ml-4 top-24"
                style="width: 120%; max-width: none !important"
                src="/images/brand/connector-cancel-to-offer.svg"
              />
              <nuxt-img
                loading="lazy"
                placeholder
                class="w-32 absolute bottom-0 -mb-4 right-4"
                src="/images/brand/connector-offer-to-sankey.svg"
              />
            </div>

            <div class="col-span-2 mb-12 mt-12 md:mt-32">
              <nuxt-img loading="lazy" placeholder class="min-w-full" src="/images/samples/personalized-offers.svg" />

              <p class="text-lg md:text-xl">
                Personalized offers are dynamically presented based on customer history and the rules you define.
              </p>
            </div>

            <div class="col-span-5 hidden md:block">
              <nuxt-img
                loading="lazy"
                placeholder
                class="min-w-full"
                src="/images/samples/combo-how-it-works-end.svg"
              />
            </div>

            <div class="col-span-3 mb-12 md:-mt-20 lg:-mt-28 xl:-mt-32 md:pr-20">
              <nuxt-img
                loading="lazy"
                placeholder
                class="md:hidden min-w-full"
                src="/images/samples/partial-sankey-small.svg"
              />

              <p class="text-lg md:text-xl">
                Track your reduced churn, the customers you’ve won back, which offers perform best, why customers leave,
                and more. See who's thinking of leaving and which cohorts are more or less receptive to certain offers.
              </p>
            </div>

            <div class="col-span-2 mb-12 md:-ml-12">
              <nuxt-img
                loading="lazy"
                placeholder
                class="md:hidden min-w-full"
                src="/images/samples/recording-large.svg"
              />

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
      <div class="container max-w-screen-xl mt-20 mb-6 lg:px-36">
        <p class="md:text-4xl text-2xl font-semibold">
          So don’t be a statistic. <span class="text-brand-purple">Higher seasonal churn isn’t inevitable</span>. Lower
          your voluntary churn by up to 42% with Churnkey's
          <span class="text-brand-green">personalized offers that are proven to work</span> at scale. It's a holiday
          win-win for everyone.
        </p>
      </div>
    </section>

    <div class="container max-w-3xl mt-20 md:visible text-center">
      <a href="https://app.churnkey.co/register?promo=RETAINSEASON">
        <ck-button size="lg" class="max-w-full m-auto mb-6">
          <span class="text-center text-lg font-semibold">
            Lock In Your Gift
            <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs"/></span>
          </span>
        </ck-button>
      </a>
      <p class="text-lg text-brand-brown font-semibold leading-relaxed">
        Use code “<span class="text-brand-green">RETAINSEASON</span>” at checkout when you go live. You’ll get 100% off
        Churnkey for your first month.
      </p>
    </div>

    <div class="container text-center">
      <nuxt-img loading="lazy" placeholder class="inline mt-16" src="/images/brand/squiggle.svg" />
    </div>

    <!-- Logocloud -->
    <div class="container max-w-screen-xl mt-6 md:visible sm:invisible text-center">
      <p class="text-lg md:text-xl text-brand-brown font-semibold">
        <br /><br />
        Trusted by founders throughout the world...
      </p>
    </div>

    <template>
      <div class="bg-white">
        <div class="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-4">
            <div class="col-span-1 flex justify-center md:col-span-1 lg:col-span-1">
              <nuxt-img loading="lazy" placeholder class="h-8" src="/images/logocloud/savvycal.svg" alt="SavvyCal" />
            </div>
            <div class="col-span-1 flex justify-center md:col-span-1 lg:col-span-1">
              <nuxt-img loading="lazy" placeholder class="h-8" src="/images/logocloud/copy.ai.svg" alt="Copy.ai" />
            </div>
            <!-- 
            <div class="col-span-1 flex justify-center md:col-span-2 lg:col-span-1">
              <nuxt-img loading="lazy" placeholder class="h-8" src="/images/logocloud/roadtrippers.svg" alt="Roadtrippers" />
            </div>
            -->
            <div class="col-span-1 flex justify-center md:col-span-1   lg:col-span-1">
              <nuxt-img loading="lazy" placeholder class="h-8" src="/images/logocloud/podomatic.svg" alt="Podomatic" />
            </div>
            <div class="col-span-1 flex justify-center md:col-span-1 lg:col-span-1">
              <nuxt-img loading="lazy" placeholder class="h-8" src="/images/logocloud/hypefury.png" alt="Hypefury" />
            </div>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script>
import FlipCountdown from '@/components/UI/FlipCountdown.vue';
import BlackFridaySignup from '@/components/UI/BlackFridaySignup.vue';

const meta = {
  title: `Churnkey's 2021 Holiday Special Gift`,
  description: `Our gift to you: higher revenue and lower voluntary churn this season. Get a month of Churnkey for free before time runs out.`,
  image: 'https://churnkey.co/img/og-image-holiday.jpg',
};

export default {
  name: 'Home',
  components: {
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
