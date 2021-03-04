<template>
  <div>
    <div class="bg-brand-sand relative">
      <!-- Feature navigation -->
      <div class="hidden md:block">
        <nuxt-link to="/example" class="bg-brand-dark-sand text-brand-brown absolute top-40 left-0 p-4 rounded-r-lg">
          <font-awesome-icon :icon="['fas', 'arrow-left']" class="mr-1" />
          Prev
        </nuxt-link>

        <nuxt-link to="/another" class="bg-brand-dark-sand text-brand-brown absolute top-40 right-0 p-4 rounded-l-lg">
          Next
          <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-1" />
        </nuxt-link>
      </div>

      <!-- Hero Content -->
      <div class="pt-12 sm:pt-16 lg:pt-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center">
            <p class="text-xl text-brand-red font-semibold">
              Feature Name
            </p>

            <h2 class="font-bold text-3xl text-brand-black sm:text-4xl lg:text-5xl">
              Headline, headline, and headline.
            </h2>

            <p class="mt-4 mb-8 text-2xl text-brand-brown max-w-xl mx-auto font-medium">
              Present personalized offers based on your customer’s history and the rules you define.
            </p>

            <a href="https://app.churnkey.co/register">
              <ck-button size="lg">
                <span class="px-16 xl:px-4 text-center text-xl font-semibold">
                  Get Started for Free <font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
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
              <img :src="require(`~/assets/images/samples/example-video.svg`)" />
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Example Content With an Image -->
    <div class="container max-w-screen-xl mt-8 mb-16 lg:px-36">
      <p class="text-3xl md:text-4xl font-semibold">
        Scene-setting copy that can be accented, just like the landing page.
        Describe the pain, set it up, make it feel really compelling, <span class="text-brand-green">then set up the fix</span>.
      </p>

      <img class="w-full mt-16" :src="require(`~/assets/images/samples/feature-hero-insights.svg`)" />
    </div>

    <!-- Example Content With a Video -->
    <div class="container max-w-screen-xl mt-8 mb-16 lg:px-36">
      <p class="text-3xl md:text-4xl font-semibold">
        Scene-setting copy that can be accented, just like the landing page.
        Describe the pain, set it up, make it feel really compelling, <span class="text-brand-green">then set up the fix</span>.
      </p>

      <video controls class="rounded-3xl mt-16 mb-4">
        <source src="~/assets/demo-session.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>

    <!-- Testimonial -->
    <section class="tracking-tight">
      <div class="container max-w-screen-lg my-24">
        <div class="md:grid grid-cols-4">
          <div class="hidden md:flex justify-center">
            <img class="rounded-full max-h-28" :src="require(`~/assets/images/people/oneup-headshot.png`)" />
          </div>

          <div class="col-span-3 text">
            <p class="text-xl font-semibold">
              Honestly, Churnkey is easily worth the cost for its cancellation feedback alone. We been able to gain so
              much insight into why users want to cancel so we can add features or fix issues.
            </p>

            <div class="flex justify-between mt-4">
              <img
                class="md:hidden rounded-full max-h-28"
                :src="require(`~/assets/images/people/oneup-headshot.png`)"
              />

              <div class="text-brand-brown font-semibold">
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

    <section class="mt-8 pb-16">
      <call-to-action></call-to-action>
    </section>
  </div>
</template>

<script>
import CallToAction from '@/components/UI/CallToAction.vue';

const meta = {
  title: `Churnkey | Pricing`,
  description:
    'We built Churnkey for our existing SaaS businesses, so we know what we would pay for it. But join our waitlist for an opportunity to help us craft the perfect product & pricing.',
  image: 'https://churnkey.co/img/og-image.jpg',
};

export default {
  name: 'Example Product',
  components: {
    CallToAction,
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
