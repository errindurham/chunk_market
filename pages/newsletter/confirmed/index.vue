<template>
  <div>
  <template>

  <main class="lg:relative bg-[#FCF7F3] max-w-6xl mx-auto pt-8 pb-8 md:rounded-3xl md:mt-28">
    <section>
      <div class="container max-w-screen-xl md:mb-10 lg:px-20">
        <nuxt-img placeholder class="mb-10 w-16 hidden md:inline-block -mt-16" src="/images/samples/logo-badge.svg" alt="No Churn" />
        <h2 class="text-3xl md:text-5xl font-semibold text-brand-black my-6 leading-snug">
          You're in! 🍾
        </h2>
        <p class="text-xl md:text-2xl mt-4 md:mt-6 mb-6 md:mb-12 font-medium text-brand-brown">
          We're thrilled to have you. You'll see us in your inbox soon. In the meantime, here are some ways you can learn more about Churnkey.
        </p>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <div class="mt-2 rounded-md shadow">
              <a
              href="/schedule-a-demo/"
                class="w-full cursor-pointer flex items-center justify-center px-8 py-3 border border-transparent text-base font-semibold rounded-md text-white bg-brand-blue md:py-4 md:text-lg md:px-10"
              >
                Get a Demo
                <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs"/></span>
              </a>
            </div>
          </div>
          <div>
            <div>
            <div class="mt-2 rounded-md shadow">
              <a
              href="https://www.linkedin.com/company/70071669/"
                class="w-full cursor-pointer flex items-center justify-center px-8 py-3 border border-transparent text-base font-semibold rounded-md text-white bg-brand-blue md:py-4 md:text-lg md:px-10"
              >
                Follow Us on LinkedIn
                <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs"/></span>
              </a>
            </div>
          </div>
          </div>
          <div>
            <div>
            <div class="mt-2 rounded-md shadow">
              <a
              href="https://x.com/churnkey"
                class="w-full cursor-pointer flex items-center justify-center px-8 py-3 border border-transparent text-base font-semibold rounded-md text-white bg-brand-blue md:py-4 md:text-lg md:px-10"
              >
                Follow Us on X (?)
                <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs"/></span>
              </a>
            </div>
          </div>
          </div>
        </div>
      </div>
    </section>
  </main>







  <!-- Question -->
  <div class="container max-w-screen-2xl text-center pt-14">
    <h2 class="text-3xl font-semibold text-center text-brand-black mb-4">
      Check out what's popular around here.
    </h2>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
      <div class="flex-col border-brand-light-sand border-4 rounded-2xl p-8">
          <div class="mb-6 flex h-10 w-10 rounded-full bg-brand-light-blue align-center">
              <div class="font-bold pt-1.5 inline-block align-middle text-brand-blue h-10 w-10 text-center">🗽</div>
          </div>
          <h3 class="font-semibold text-lg pb-2">Guides, guides, and more guides.</h3>
          <p class="text-brand-brown pb-2">Check out our tips on LTV, achieving negative churn, subscription KPIs, customer health, and all that.</p>
          <a href="https://churnkey.co/resources/tag/subscription-metrics/" class="text-base font-semibold leading-7 pt-2 text-brand-blue">
                  Check out the archives <span aria-hidden="true">→</span>
          </a>
      </div>
      <div class="flex-col border-brand-light-sand border-4 rounded-2xl p-8">
        <div class="mb-6 flex h-10 w-10 rounded-full bg-brand-light-blue align-center">
              <div class="font-bold pt-1.5 inline-block align-middle text-brand-blue h-10 w-10 text-center">🎙️</div>
          </div>
          <h3 class="font-semibold text-lg pb-2">Our show is an asset for you.</h3>
          <p class="text-brand-brown pb-2">Subscription Heroes spotlights the heroes behind the world's most successful subscription businesses.</p>
          <a href="https://churnkey.co/subscription-heroes/" class="text-base font-semibold leading-7 pt-2 text-brand-blue">
                  Listen now <span aria-hidden="true">→</span>
          </a>
      </div>
      <div class="flex-col border-brand-light-sand border-4 rounded-2xl p-8">
        <div class="mb-6 flex h-10 w-10 rounded-full bg-brand-light-blue align-center">
              <div class="font-bold pt-1.5 inline-block align-middle text-brand-blue h-10 w-10 text-center">🚀</div>
          </div>
          <h3 class="font-semibold text-lg pb-2">What we've shipped lately.</h3>
          <p class="text-brand-brown pb-2">We release new products, improvements, and features. A lot. And you know we can't help but talk about them.</p>
          <a href="https://churnkey.co/blog/tag/product-releases/" class="text-base font-semibold leading-7 pt-2 text-brand-blue">
                  See the latest <span aria-hidden="true">→</span>
          </a>
      </div>
    </div>
  </div>     
  

  <!-- Question -->
  <div class="container max-w-screen-xl text-center pt-24">
    <h2 class="text-3xl font-semibold text-center text-brand-black mb-4">
      Every customer starts as a stranger.
    </h2>
    <p class="text-2xl font-medium text-brand-brown">
      We've earned the trust of some of the world's biggest brands.
      </p>
      <div class="rounded-lg shadow-md inline-block mx-auto my-6">
            <a
              href="/case-studies"
              class="inline-block text-center rounded-lg border border-transparent bg-brand-blue px-6 py-3 text-base font-semibold text-white"
              aria-describedby="tier-scale"
            >
              Read Customer Stories
              <span class="animate-arrow"
                ><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
              </span>
            </a>
      </div>
  </div>
  <!--  Images Section -->
  <div class="mt-8 pb-20">
    <div class="flex justify-center gap-0 py-4 overflow-hidden font-semibold text-lg" onclick="location.href='/case-studies';">
        <div class="relative w-80 h-fit flex-none overflow-hidden rounded-xl bg-brand-yellow rounded-2xl p-8 rotate-2 hover:rotate-0 text-brand-black hover:scale-105 cursor-pointer transition-all">
          "The results are immediate. We've been able to reliably reduce the number of users churning on our product.The product is constantly improving and the technical support is excellent."
        </div>
        
        <div class="relative w-80 h-fit flex-none -rotate-6 bg-brand-purple text-white rounded-2xl p-8 hover:scale-105 hover:rotate-0 cursor-pointer transition-all">
          "I can confidently say that it has been an absolute game-changer for my business. With a jaw-dropping 1600% ROI from our subscription, Churnkey has exceeded our expectations and truly delivered on their promises."
        </div>
        <div class="relative w-80 mt-12 h-fit flex-none bg-[#2888A6] rotate-6 text-white rounded-2xl p-8 hover:scale-105 hover:rotate-0 cursor-pointer transition-all">
          "Churnkey allows us to help our customers while giving me the headspace to focus on product, community, and growth."
        </div>
        <div class="relative w-80 h-fit flex-none bg-[#FFCD9C] -rotate-2 rounded-2xl p-8 hover:scale-105 hover:rotate-0 cursor-pointer transition-all">
          "Churnkey’s retention platform is in a league of its own. Cancel flows and dunning are easy to setup, extremely effective for reducing churn, and constantly being improved to stay on the cutting edge of retention strategy."
        </div>
    </div>
  </div>
  </template>

  </div>
  
</template>

<script>
import CallToAction from '@/components/UI/CallToAction.vue';
import Features from '@/components/UI/Features.vue';
import Testimonial from '@/components/UI/Testimonial.vue';

const meta = {
  title: `Our Newsletter | Churnkey`,
  description: 'Join over 3,500 people who get our occasional newsletter. Full of product updates, industry trends, and tactics proven to keep your customers happier for longer.',
  image: 'https://churnkey.co/img/og-image-22.jpg',
};

export default {
  name: 'ExampleProduct',
  components: {
    CallToAction,
    Features,
    Testimonial,
  },
  data() {
    return {
      activeFaq: [],
    };
  },
  methods: {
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
