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
              <img :src="require(`~/assets/images/samples/feature-hero-dunning.png`)" />
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Testimonial -->
    <section class="">
      <Testimonial :image="require(`~/assets/images/people/grant-headshot.png`)">
        No founder wants to think about failed payments or has the time to deal with them. Churnkey stepped up and did it for us — setting us up quickly and optimizing everything — so we could focus on what we love to do: ship fast and grow faster.

        <template v-slot:author>
          Grant Cooper, <br />
          Co-founder of Cometly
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

    <div class="max-w-6xl mx-auto bg-brand-soft-sand rounded-xl overflow-hidden text-brand-black">
      <div class="md:flex">
        <div class="md:shrink-0">
          <img class="h-48 w-full object-cover md:h-full md:w-48" src="/img/store.jpg" alt="Man looking at item at a store">
        </div>
        <div class="p-8">
          <div class="uppercase tracking-widest text-sm text-brand-purple font-bold">Case study</div>
          <p class="block mt-1 text-xl font-semibold text-brand-black">Finding customers for your new business</p>
          <p class="mt-2 text-brand-brown leading-relaxed text-lg">Getting a new business off the ground is a lot of hard work. Here are five ideas you can use to find your first customers.</p>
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
        Everything Churnkey does for you...      </p>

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
