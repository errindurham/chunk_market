<template>
  <div>
    <div class="bg-brand-sand relative">
      <!-- Feature navigation -->
      <div class="hidden md:block">
        <nuxt-link to="/feature/cancellation-insights" class="bg-brand-dark-sand text-brand-brown absolute top-40 left-0 p-4 rounded-r-lg">
          <font-awesome-icon :icon="['fas', 'arrow-left']" class="mr-1" />
          Prev
        </nuxt-link>

        <nuxt-link to="/feature/dynamic-offers" class="bg-brand-dark-sand text-brand-brown absolute top-40 right-0 p-4 rounded-l-lg">
          Next
          <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-1" />
        </nuxt-link>
      </div>

      <!-- Hero Content -->
      <div class="pt-12 sm:pt-16 lg:pt-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center">
            <div class="rounded-full px-6 py-1 inline-flex rounded-md bg-purple-500 text-purple-100 font-semibold tracking-tight mb-5">
              In Development
            </div>
            <p class="text-xl text-brand-red font-semibold tracking-tight">
              Customer Segmentation
            </p>

            <h2 class="font-bold text-3xl text-brand-black sm:text-4xl lg:text-5xl tracking-tight">
              One size doesn’t fit all.
            </h2>

            <p class="mt-4 mb-8 text-2xl text-brand-brown max-w-xl mx-auto font-medium tracking-tight">
              A new customer who cancels a day after subscribing should be treated differently than someone who subscribed to your SaaS for years.
            </p>

            <a href="https://app.churnkey.co/register">
              <ck-button size="lg">
                <span class="px-16 xl:px-4 text-center text-xl font-semibold tracking-tight">
                  Keep More Customers <font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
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
              <img :src="require(`~/assets/images/samples/features/feature-segment.svg`)" />
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Example Content With an Image -->
    <div class="container max-w-screen-xl mt-8 mb-16 lg:px-36">
      <p class="text-3xl md:text-4xl font-semibold tracking-tight">
        Customer Segments let you <span class="text-brand-green">deliver the right cancellation experience to the right customers</span>. Simply connect your Stripe account to create segments based on billing intervals, subscription plans, LTV, and other customer data points. Then let Churnkey deliver personalized flows to each customer.
      </p>

      <img class="w-full mt-16" :src="require(`~/assets/images/samples/feature-hero-segments.svg`)" />
    </div>

    <!-- Testimonial -->
    <section class="tracking-tight">
      <div class="container max-w-screen-lg my-24">
        <div class="md:grid grid-cols-4">
          <div class="hidden md:flex justify-center">
            <img class="rounded-full max-h-28" :src="require(`~/assets/images/people/paperbell-headshot.jpg`)" />
          </div>

          <div class="col-span-3 text">
            <p class="text-xl font-semibold tracking-tight">
              Churnkey pays for itself instantly. Very clever product.
            </p>

            <div class="flex justify-between mt-4">
              <img
                class="md:hidden rounded-full max-h-28"
                :src="require(`~/assets/images/people/paperbell-headshot.jpg`)"
              />

              <div class="text-brand-brown font-semibold tracking-tight">
                Laura Roeder, <br />
                Founder of Paperbell
              </div>

              <div>
                <img :src="require(`~/assets/images/brand/quotation-mark.svg`)" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <div class="container text-center">
      <img class="inline mt-4 mb-12" :src="require(`~/assets/images/brand/squiggle.svg`)" />
    </div>

    <div class="container max-w-screen-xl mt-8 mb-16 lg:px-36 text-center">
      <p class="text-3xl md:text-4xl font-semibold tracking-tight mb-12">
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
  title: `Churnkey | Customer Segments`,
  description:
    'Deliver the right cancellation experience to the right customer at the right time.',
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
