<template>
  <div>
    <div class="bg-brand-sand relative">
      <!-- Feature navigation -->
      <div class="hidden md:block">
        <nuxt-link to="/feature/customer-segmentation" class="bg-brand-dark-sand text-brand-brown absolute top-40 left-0 p-4 rounded-r-lg">
          <font-awesome-icon :icon="['fas', 'arrow-left']" class="mr-1" />
          Prev
        </nuxt-link>

        <nuxt-link to="/feature/no-code-editor" class="bg-brand-dark-sand text-brand-brown absolute top-40 right-0 p-4 rounded-l-lg">
          Next
          <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-1" />
        </nuxt-link>
      </div>

      <!-- Hero Content -->
      <div class="pt-12 sm:pt-16 lg:pt-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center">
            <p class="text-xl text-brand-red font-semibold tracking-tight">
              Dynamic Offers
            </p>

            <h2 class="font-bold text-3xl text-brand-black sm:text-4xl lg:text-5xl tracking-tight">
              Reduce cancellations by serving up the right offer at the right time.
            </h2>

            <p class="mt-4 mb-8 text-2xl text-brand-brown max-w-xl mx-auto font-medium tracking-tight">
              Save customers at the moment of cancellation with dynamic offers designed to keep them subscribed.
            </p>

            <a href="https://app.churnkey.co/register">
              <ck-button size="lg">
                <span class="px-16 xl:px-4 text-center text-xl font-semibold subpixel-antialiased tracking-tight">
                  Keep More Customers &nbsp;<font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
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

    <!-- Example Content With an Image -->
    <div class="container max-w-screen-xl mt-8 mb-16 lg:px-36">
      <p class="text-3xl md:text-4xl font-semibold tracking-tight">
        You know that a big portion of your churning customers don’t actually want to leave, but it’s difficult offering custom offboarding packages to everyone. You know that if you could provide a set of customers some sort of incentive to stay, though, that <span class="text-brand-green">you could keep a lot of them around</span>.
      </p>
      <img class="w-full mt-16" :src="require(`~/assets/images/samples/feature-hero-offers.svg`)" />
    </div>

    <!-- Example Content With a Video -->
    <div class="container max-w-screen-xl mt-8 mb-16 lg:px-36">
      <p class="text-3xl md:text-4xl font-semibold tracking-tight">
        Every time a customer hits that cancel button, <span class="text-brand-green">you can offer something that would work better for them (and better for your business)</span>. Calculate the best deal in real time, based on factors like lifetime value, subscription tier, and more.
      </p>
    </div>

    <!-- Testimonial -->
    <section class="tracking-tight">
      <div class="container max-w-screen-lg my-24">
        <div class="md:grid grid-cols-4">
          <div class="hidden md:flex justify-center">
            <img class="rounded-full max-h-28" :src="require(`~/assets/images/people/oneup-headshot.png`)" />
          </div>

          <div class="col-span-3 text">
            <p class="text-xl font-semibold tracking-tight">
              Honestly, Churnkey is easily worth the cost for its cancellation feedback alone. We been able to gain so
              much insight into why users want to cancel so we can add features or fix issues.
            </p>

            <div class="flex justify-between mt-4">
              <img
                class="md:hidden rounded-full max-h-28"
                :src="require(`~/assets/images/people/oneup-headshot.png`)"
              />

              <div class="text-brand-brown font-semibold tracking-tight">
                Davis Baer, <br />
                Co-founder of OneUp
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
  title: `Churnkey | Dynamic Offers`,
  description:
    'Reduce cancellations by serving up the right offer at the right time.',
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
