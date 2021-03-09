<template>
  <div>
    <div class="bg-brand-sand relative">
      <!-- Feature navigation -->
      <div class="hidden md:block">
        <nuxt-link to="/feature/no-code-editor" class="bg-brand-dark-sand text-brand-brown absolute top-40 left-0 p-4 rounded-r-lg">
          <font-awesome-icon :icon="['fas', 'arrow-left']" class="mr-1" />
          Prev
        </nuxt-link>

        <nuxt-link to="/feature/subscription-pauses" class="bg-brand-dark-sand text-brand-brown absolute top-40 right-0 p-4 rounded-l-lg">
          Next
          <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-1" />
        </nuxt-link>
      </div>

      <!-- Hero Content -->
      <div class="pt-12 sm:pt-16 lg:pt-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center">
            <p class="text-xl text-brand-red font-semibold tracking-tight">
              Session Playback
            </p>

            <h2 class="font-bold text-3xl text-brand-black sm:text-4xl lg:text-5xl tracking-tight">
              Experience every single session.
            </h2>

            <p class="mt-4 mb-8 text-2xl text-brand-brown max-w-xl mx-auto font-medium tracking-tight">
              Understand how customers react to your cancellation flow as if you were sitting with them. Experience every hesitation, every lingering cursor, so you can craft more enticing offers.
            </p>

            <a href="https://app.churnkey.co/register">
              <ck-button size="lg">
                <span class="px-16 xl:px-4 text-center text-xl font-semibold tracking-tight">
                  Get In Your Customers' Heads &nbsp;<font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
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
            <video controls class="rounded-3xl md:w-full mt-16 mb-4 justify-center shadow-md">
              <source src="~/assets/images/samples/features/session-recording.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </div>
    </div>

    <!-- Example Content With an Image -->
    <div class="container max-w-screen-xl mt-8 mb-16 lg:px-36">
      <p class="text-3xl md:text-4xl font-semibold tracking-tight">
        Customer churn is a black box. Without the right tools and analytics, <span class="text-brand-purple">stats only tell part of the story</span>.
      </p>
        <img class="w-full mt-16" :src="require(`~/assets/images/samples/features/feature-recording-list.png`)" />
    </div>

    <div class="container max-w-screen-xl mt-8 mb-16 lg:px-36">
      <p class="text-3xl md:text-4xl font-semibold tracking-tight">
        But with live sessions, <span class="text-brand-green">see how every customer reacts</span>, in real-time session recordings, to the offers you present to them. Watch what gives them pause and what makes them pause, so you can tune your cancellation experiences.
      </p>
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
  title: `Churnkey | Session Recordings`,
  description:
    'Understand how customers react to your cancellation flow as if you were sitting with them. Witness every hesitation, every lingering cursor, so you can craft more enticing offers.',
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
