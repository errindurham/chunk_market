<template>
  <div>
    <div class="bg-brand-sand relative pb-12">
      <!-- Feature navigation -->
      <div class="hidden md:block">
        <nuxt-link
          to="/feature/customer-segmentation"
          class="bg-brand-dark-sand text-brand-brown absolute top-40 left-0 p-4 rounded-r-lg"
        >
          <font-awesome-icon :icon="['fas', 'arrow-left']" class="mr-1" />
          Prev
        </nuxt-link>

        <nuxt-link
          to="/feature/no-code-editor"
          class="bg-brand-dark-sand text-brand-brown absolute top-40 right-0 p-4 rounded-l-lg"
        >
          Next
          <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-1" />
        </nuxt-link>
      </div>

      <!-- Hero Content -->
      <div class="pt-12 sm:pt-16 lg:pt-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center">
            <p class="text-xl text-brand-red font-semibold">
              Integrations
            </p>

            <h2 class="font-bold text-3xl text-brand-black sm:text-4xl lg:text-5xl">
              We play nice with your retention ecosystem.
            </h2>

            <p class="mt-4 mb-8 text-2xl text-brand-brown max-w-xl mx-auto font-medium">
              Churnkey integrates with a number of billing and CRM tools. Don't see what you need? <a class="text-brand-blue" href="https://savvycal.com/churnkey/chat">Let's talk</a>.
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

      <!-- Video / Screenshot 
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
      -->
    </div>

  <!-- Integrations Grid --> 
  <!-- This example requires Tailwind CSS v2.0+ -->
      <div class="container max-w-screen-xl mt-8 mb-16 lg:px-36">

        <div class="py-12 bg-white">
            <h2 class="sr-only">A better way to send money.</h2>
            <dl class="space-y-10 lg:space-y-0 lg:grid lg:grid-cols-2 gap-12 lg:gap-10">
              <div>
                <dt>
                  <div class="flex items-center justify-center h-12 w-32 -ml-3 rounded-md text-white">
                    <div class="h-12 w-32">
                      <img :src="require(`~/assets/images/integrations/stripe-slate.svg`)" />
                    </div>
                  </div>
                </dt>
                <dd class="mt-4 text-xl text-brand-brown">
                  You know that a big portion of your churning customers don’t actually want to leave, but it’s difficult offering
                  custom offboarding packages to everyone. You know that if you could provide a set of customers some sort of
                  incentive to stay, though,
                </dd>
              </div>
              <div>
                <dt>
                  <div class="flex items-center justify-center h-12 w-32 -ml-3 rounded-md text-white">
                    <div class="h-12 w-32">
                      <img :src="require(`~/assets/images/integrations/slack.svg`)" />
                    </div>
                  </div>
                </dt>
                <dd class="mt-4 text-xl text-brand-brown">
                  You know that a big portion of your churning customers don’t actually want to leave, but it’s difficult offering
        custom offboarding packages to everyone. You know that if you could provide a set of customers some sort of
        incentive to stay, though,
                </dd>
              </div>
              <div>
                <dt>
                  <div class="flex items-center justify-center h-12 w-32 -ml-1 rounded-md text-white">
                    <div class="h-12 w-32">
                      <img :src="require(`~/assets/images/integrations/billflow.svg`)" />
                    </div>
                  </div>
                </dt>
                <dd class="mt-4 text-xl text-brand-brown">
                  You know that a big portion of your churning customers don’t actually want to leave, but it’s difficult offering
        custom offboarding packages to everyone. You know that if you could provide a set of customers some sort of
        incentive to stay, though,
                </dd>
              </div>
              <div>
                <dt>
                  <div class="flex items-center justify-center h-12 w-24 rounded-md bg-indigo-500 text-white">
                    <div class="h-6 w-12">Webhooks</div>
                  </div>
                </dt>
                <dd class="mt-4 text-xl text-brand-brown">
                  You know that a big portion of your churning customers don’t actually want to leave, but it’s difficult offering
        custom offboarding packages to everyone. You know that if you could provide a set of customers some sort of
        incentive to stay, though,
                </dd>
              </div>
            </dl>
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
  title: `Churnkey | Integrations`,
  description: 'We play nice with your retention ecosystem.',
  image: 'https://churnkey.co/img/og-image.jpg',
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
