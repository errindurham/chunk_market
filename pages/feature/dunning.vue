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

            <p class="mt-4 mb-8 text-2xl text-brand-brown mx-auto font-medium leading-relaxed">
              Get paid before it's too late, without having to become a payment recovery expert. Optimized by AI models,
              ready to go in minutes.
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
              <img :src="require(`~/assets/images/samples/features/failed-payments/dunning-hero.png`)" />
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Testimonial -->
    <section class="">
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

    <!-- Content With an Image -->
    <div class="container max-w-screen-xl mt-8 mb-16 lg:px-36">
      <p class="md:text-4xl text-2xl font-semibold">
        When you lose revenue from people who actively <i>want</i> to pay you,
        <span class="text-brand-red">your business shrinks along with your reputation</span>. But it's not a problem you
        created. Banks, credit card companies, and their opaque policies are causing
        <span class="text-brand-purple">up to 40% of your churn</span>.
      </p>
      <p class="md:text-4xl mt-8 text-2xl font-semibold">
        So what do you do? You're not going to become a payment recovery expert. And why should you?
      </p>
      <p class="md:text-4xl mt-8 text-2xl font-semibold">
        <span class="text-brand-green">Leave it to us</span>. Our modern payment recovery service — leveraging machine
        learning and our churn expertise — keeps your customer accounts in good standing.
      </p>
    </div>

    <!-- Transition -->
    <div class="container max-w-screen-xl my-20 md:visible text-center">
      <p class="md:text-5xl text-3xl font-semibold text-center text-brand-black">
        Your <span class="text-brand-green">customer-obsessed team</span> can spin up our modern payment recovery system
        in minutes.
      </p>
    </div>

    <!--  Alternating TUI -->
    <template>
      <div class="relative bg-white pt-16 pb-32 overflow-hidden">
        <div class="relative">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-16 lg:max-w-none lg:mx-0 lg:px-0">
              <div>
                <div class="uppercase tracking-wide text-sm font-bold text-brand-purple">
                  Effortless Personalization, Done For You
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-bold text-brand-black">
                    Speak to your customers on an individual basis, at scale
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    Every one of your customers is unique: they speak different languages, live in different time zones,
                    subscribe to different plans, and use different payment methods. Churnkey optimizes messaging on
                    your behalf to boost recovery rates alongside your revenue.
                  </p>
                  <div class="mt-6">
                    <a
                      href="#"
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
                <img
                  class="w-full rounded-xl shadow-xl ring-1 ring-black ring-opacity-5 lg:absolute lg:left-0 lg:h-full lg:w-auto lg:max-w-none"
                  src="~/assets/images/samples/features/failed-payments/placeholder.svg"
                  alt="ALT TEXT"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="mt-24">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-32 lg:max-w-none lg:mx-0 lg:px-0 lg:col-start-2">
              <div>
                <div class="uppercase tracking-wide text-sm font-bold text-brand-purple">
                  Retry Intelligently
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-bold text-brand-black">
                    Solve payment errors without customers having to be involved
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    Sometimes the best way to solve a problem is to just get it done for people. Using behind-the-scenes
                    algorithmic optimization, Churnkey will resolve your customer's payment failure and ensure future
                    payments will clear. All this without needleess cancellations and wasted effort for your
                    customer-facing teams.
                  </p>
                  <div class="mt-6">
                    <a
                      href="#"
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
                <img
                  class="w-full rounded-xl shadow-xl ring-1 ring-black ring-opacity-5 lg:absolute lg:right-0 lg:h-full lg:w-auto lg:max-w-none"
                  src="~/assets/images/samples/features/failed-payments/placeholder.svg"
                  alt="ALT TEXT"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="relative">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24 pt-16">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-16 lg:max-w-none lg:mx-0 lg:px-0">
              <div>
                <div class="uppercase tracking-wide text-sm font-bold text-brand-purple">
                  Deepen Customer Trust
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-bold text-brand-black">
                    Communications, payment forms, and more: all done on your domain, under your brand
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    Nobody should open messages from strange companies or input payment information into strange forms.
                    Churnkey increases trust and recovery rates by only using modern verification practices so we can do
                    everything from your unique domain name.
                  </p>
                  <div class="mt-6">
                    <a
                      href="#"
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
                <img
                  class="w-full rounded-xl shadow-xl ring-1 ring-black ring-opacity-5 lg:absolute lg:left-0 lg:h-full lg:w-auto lg:max-w-none"
                  src="~/assets/images/samples/features/failed-payments/placeholder.svg"
                  alt="ALT TEXT"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="mt-24">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-32 lg:max-w-none lg:mx-0 lg:px-0 lg:col-start-2">
              <div>
                <div class="uppercase tracking-wide text-sm font-bold text-brand-purple">
                  Enhanced by Voluntary Churn Best Practices
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-bold text-brand-black">
                    Preventing passive churn doesn't mean a passive solution
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    You'll get our expertise in cancel flows and targeted offers when you use Churnkey for failed
                    payments. Because sometimes customers need a little extra time or can only pay partial invoices. We
                    build and deploy inventive payment solutions for you.
                  </p>
                  <div class="mt-6">
                    <a
                      href="#"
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
                <img
                  class="w-full rounded-xl shadow-xl ring-1 ring-black ring-opacity-5 lg:absolute lg:right-0 lg:h-full lg:w-auto lg:max-w-none"
                  src="~/assets/images/samples/features/failed-payments/placeholder.svg"
                  alt="ALT TEXT"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="relative">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24 pt-16">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-16 lg:max-w-none lg:mx-0 lg:px-0">
              <div>
                <div class="uppercase tracking-wide text-sm font-bold text-brand-purple">
                  Improvements Made For You Over Time
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-bold text-brand-black">
                    We focus on churn you can't control, so you can focus on what you <i>can</i> control
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    Boosting revenue by solving your failed payment problems shouldn't require anybody on your team to
                    become experts in bank error codes and message deliverability. You've got a product to improve.
                    We've got payments to get back for you.
                  </p>
                  <div class="mt-6">
                    <a
                      href="#"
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
                <img
                  class="w-full rounded-xl shadow-xl ring-1 ring-black ring-opacity-5 lg:absolute lg:left-0 lg:h-full lg:w-auto lg:max-w-none"
                  src="~/assets/images/samples/features/failed-payments/placeholder.svg"
                  alt="ALT TEXT"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="mt-24">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-32 lg:max-w-none lg:mx-0 lg:px-0 lg:col-start-2">
              <div>
                <div class="uppercase tracking-wide text-sm font-bold text-brand-purple">
                  Use it free, up to $25K MRR
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-bold text-brand-black">
                    Payment recovery so good, every business should be using it
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    Your business deserves the best tools. That's why companies generating up to $25K MRR get our modern
                    payment recovery product for free. Because getting started with the best involuntary churn solution
                    shouldn't be a setback.
                  </p>
                  <div class="mt-6">
                    <a
                      href="#"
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
                <img
                  class="w-full rounded-xl shadow-xl ring-1 ring-black ring-opacity-5 lg:absolute lg:right-0 lg:h-full lg:w-auto lg:max-w-none"
                  src="~/assets/images/samples/features/failed-payments/placeholder.svg"
                  alt="ALT TEXT"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>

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
