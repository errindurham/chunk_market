<template>
  <div>
    <!-- Hero -->
    <section
      class="relative pb-32 lg:pt-10 bg-no-repeat bg-cover bg-center lg:bg-stretch"
      :style="{ backgroundImage: 'url(' + require('~/assets/images/brand/bg-flow.png') + ')' }"
    >
      <div class="mx-auto max-w-screen-2xl w-full pt-16 pb-20 text-center lg:text-left lg:flex">
        <div class="px-4 lg:w-1/2 sm:px-8 xl:pr-16">
          <h3 class="text-brand-red font-semibold text-xl">A Free Service from Churnkey</h3>

          <h1 class="text-4xl md:text-5xl tracking-tight font-semibold text-brand-black my-5 leading-tight">
            How's your churn?
          </h1>
          <p
            class="tracking-tight mt-4 pb-8 text-2xl leading-snug font-medium text-brand-brown max-w-screen-lg mx-auto"
          >
            Get continuous churn alerts and reports via email for your SaaS business. Simply connect Stripe and go.
          </p>
          <div>
            <a href="https://app.churnkey.co/register">
              <ck-button size="lg">
                <span class="px-4 md:px-16 xl:px-4 text-center text-xl font-semibold whitespace-nowrap">
                  Connect with Stripe <font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
                </span>
              </ck-button>
            </a>
            <div>
              <div class="text-brand-brown my-10 text-lg text-left inline-block mx-auto">
                <div>
                  <font-awesome-icon :icon="['fas', 'check']" class="mr-2" />
                  No hidden fees, always free
                </div>
                <div class="mt-2">
                  <font-awesome-icon :icon="['fas', 'check']" class="mr-2" />
                  Churnkey is a
                  <a class="text-brand-blue" href="https://stripe.com/partner-program">Stripe Verified Partner</a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="lg:w-1/2">
          <nuxt-img
            loading="lazy"
            placeholder
            class="px-6 w-full"
            src="/images/samples/example-video.svg"
            alt="Preview of Churnkey dashboard"
          />
        </div>
      </div>
    </section>

    <!-- Testimonial -->
    <section class="tracking-tight">
      <div class="container max-w-screen-lg my-24">
        <div class="md:grid grid-cols-4">
          <div class="hidden md:flex justify-center">
            <nuxt-img
              loading="lazy"
              placeholder
              class="rounded-full h-full max-h-28"
              src="/images/people/oneup-headshot.png"
            />
          </div>

          <div class="col-span-3 text">
            <p class="text-xl text-brand-black font-semibold">
              Honestly, Churnkey is easily worth the cost for its cancellation feedback alone. We've been able to gain
              so much insight into why users want to cancel so we can add features or fix issues.
            </p>

            <div class="flex justify-between items-end mt-4">
              <nuxt-img
                loading="lazy"
                placeholder
                class="md:hidden rounded-full h-full max-h-28"
                src="/images/people/oneup-headshot.png"
              />

              <div class="text-brand-brown font-semibold">
                Davis Baer, <br />
                Co-founder of OneUp
              </div>

              <div>
                <nuxt-img loading="lazy" placeholder src="/images/brand/quotation-mark.svg" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Main content -->
    <section class="tracking-tight">
      <div class="container max-w-screen-xl mb-20 lg:px-36">
        <p class="text-4xl font-semibold">
          This is a pitch area for the feature in question. Could have a couple screenshot areas with explanation below,
          then do another CTA 👇
        </p>
      </div>

      <logo-divider />

      <!-- Example Content -->
      <div class="container max-w-screen-xl mt-12 mb-16 lg:px-36">
        <p class="text-3xl md:text-4xl font-semibold text-brand-red">
          Header
        </p>

        <p class="text-3xl md:text-4xl font-semibold">
          Build custom calls to action and create separate flows for specific sets of your customers.
        </p>

        <nuxt-img loading="lazy" placeholder class="w-full my-4" src="/images/samples/feature-hero-offers.svg" />

        <p class="text-2xl text-brand-brown font-semibold">
          Free trial? Yearly subscription? Already applied a coupon? Churnkey is aware of the
          <span class="text-brand-black">nuance within your customer base</span> and adapts accordingly.

          <nuxt-link to="/feature/dynamic-offers" class="text-brand-blue">
            Learn More
            <font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
          </nuxt-link>
        </p>
        <ul class="list-none list-inside text-2xl font-semibold text-brand-brown mt-4 ml-4 space-y-2">
          <li>
            <font-awesome-icon :icon="['fas', 'check']" class="text-brand-green opacity-80 mr-3" /><span
              class="text-brand-brown"
              >Churn rate by cohorts</span
            >
          </li>
          <li>
            <font-awesome-icon :icon="['fas', 'check']" class="text-brand-green opacity-80 mr-3" /><span
              class="text-brand-brown"
              >Churn rate by subscription plans</span
            >
          </li>
          <li>
            <font-awesome-icon :icon="['fas', 'check']" class="text-brand-green opacity-80 mr-3" /><span
              class="text-brand-brown"
              >Churn rate by billing intervals (i.e. monthly vs. annual)</span
            >
          </li>
          <li>
            <font-awesome-icon :icon="['fas', 'check']" class="text-brand-green opacity-80 mr-3" /><span
              class="text-brand-brown"
              >Qualitative data benchmarks (B2B, B2C, etc.)</span
            >
          </li>
          <li>
            <font-awesome-icon :icon="['fas', 'check']" class="text-brand-green opacity-80 mr-3" /><span
              class="text-brand-brown"
              >Involuntary churn report</span
            >
          </li>
          <li>
            <font-awesome-icon :icon="['fas', 'check']" class="text-brand-green opacity-80 mr-3" /><span
              class="text-brand-brown"
              >Voluntary churn report</span
            >
          </li>
          <li>
            <font-awesome-icon :icon="['fas', 'check']" class="text-brand-green opacity-80 mr-3" /><span
              class="text-brand-brown"
              >Growth ceiling calculation report</span
            >
          </li>
          <li>
            <font-awesome-icon :icon="['fas', 'check']" class="text-brand-green opacity-80 mr-3" /><span
              class="text-brand-brown"
              >And more!</span
            >
          </li>
        </ul>
      </div>

      <logo-divider />

      <!-- Example Content -->
      <div class="container max-w-screen-xl mt-12 mb-16 lg:px-36">
        <p class="text-3xl md:text-4xl font-semibold text-brand-red">
          Header
        </p>

        <p class="text-3xl md:text-4xl font-semibold">
          Build custom calls to action and create separate flows for specific sets of your customers.
        </p>

        <nuxt-img loading="lazy" placeholder class="w-full my-4" src="/images/samples/feature-hero-offers.svg" />

        <p class="text-2xl text-brand-brown font-semibold">
          Free trial? Yearly subscription? Already applied a coupon? Churnkey is aware of the
          <span class="text-brand-black">nuance within your customer base</span> and adapts accordingly.

          <nuxt-link to="/feature/dynamic-offers" class="text-brand-blue">
            Learn More
            <font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
          </nuxt-link>
        </p>
      </div>
    </section>

    <div class="container text-center">
      <nuxt-img loading="lazy" placeholder class="inline mt-4 mb-20" src="/images/brand/squiggle.svg" />
    </div>

    <section class="pb-16">
      <call-to-action></call-to-action>
    </section>
  </div>
</template>

<script>
import CallToAction from '@/components/UI/CallToAction.vue';
import LogoDivider from '@/components/UI/LogoDivider.vue';

const meta = {
  title: `Unlock your company’s revenue potential | Churnkey`,
  description: `Churnkey handles the heavy lifting for your SaaS's offboarding experience. One line of code cuts churn in minutes thanks to dynamic deals, session recording, insights and more. Book a demo or try it free.`,
  image: 'https://churnkey.co/img/og-image-22.jpg',
};

export default {
  name: 'Home',
  components: {
    LogoDivider,
    CallToAction,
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
