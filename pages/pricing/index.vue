<template>
  <div>
    <div class="pt-8 md:pt-12">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <h2 class="font-bold text-3xl text-brand-black sm:text-4xl lg:text-5xl">
            Pricing that fits.
          </h2>
          <p class="mt-3 text-lg md:text-2xl font-medium text-brand-brown max-w-3xl mx-auto">
            A single, flexible plan packed with every feature from the first day. <br />Free until you go live.
          </p>
        </div>
      </div>
    </div>

<!-- This example requires Tailwind CSS v2.0+ -->
<template>
  <div class="bg-gray-900">
    <div class="pt-12 px-4 sm:px-6 lg:px-8 lg:pt-20">
      <div class="text-center">
        <h2 class="text-xl leading-6 font-semibold text-gray-300">Pricing</h2>
        <p class="mt-2 text-3xl tracking-tight font-bold text-white sm:text-4xl lg:text-5xl">The right price for you, whoever you are</p>
        <p class="mt-3 max-w-4xl mx-auto text-xl text-gray-300 sm:mt-5 sm:text-2xl">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Velit numquam eligendi quos odit doloribus molestiae voluptatum.</p>
      </div>
    </div>

    <div class="mt-16 bg-white pb-12 lg:mt-20 lg:pb-20">
      <div class="relative z-0">
        <div class="absolute inset-0 h-5/6 bg-gray-900 lg:h-2/3" />
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="relative lg:grid lg:grid-cols-7">
            <div class="mx-auto max-w-md lg:mx-0 lg:max-w-none lg:col-start-1 lg:col-end-3 lg:row-start-2 lg:row-end-3">
              <div class="h-full flex flex-col rounded-lg shadow-lg overflow-hidden lg:rounded-none lg:rounded-l-lg">
                <div class="flex-1 flex flex-col">
                  <div class="bg-white px-6 py-10">
                    <div>
                      <h3 class="text-center text-2xl font-medium text-gray-900" id="tier-hobby">Hobby</h3>
                      <div class="mt-4 flex items-center justify-center">
                        <span class="px-3 flex items-start text-6xl tracking-tight text-gray-900">
                          <span class="mt-2 mr-2 text-4xl tracking-tight font-medium"> $ </span>
                          <span class="font-bold"> 79 </span>
                        </span>
                        <span class="text-xl font-medium text-gray-500"> /month </span>
                      </div>
                    </div>
                  </div>
                  <div class="flex-1 flex flex-col justify-between border-t-2 border-gray-100 p-6 bg-gray-50 sm:p-10 lg:p-6 xl:p-10">
                    <ul role="list" class="space-y-4">
                      <li v-for="feature in hobbyFeatures" :key="feature" class="flex items-start">
                        <div class="flex-shrink-0">
                          <CheckIcon class="flex-shrink-0 h-6 w-6 text-green-500" aria-hidden="true" />
                        </div>
                        <p class="ml-3 text-base font-medium text-gray-500">
                          {{ feature }}
                        </p>
                      </li>
                    </ul>
                    <div class="mt-8">
                      <div class="rounded-lg shadow-md">
                        <a href="#" class="block w-full text-center rounded-lg border border-transparent bg-white px-6 py-3 text-base font-medium text-indigo-600 hover:bg-gray-50" aria-describedby="tier-hobby"> Start your trial </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="mt-10 max-w-lg mx-auto lg:mt-0 lg:max-w-none lg:mx-0 lg:col-start-3 lg:col-end-6 lg:row-start-1 lg:row-end-4">
              <div class="relative z-10 rounded-lg shadow-xl">
                <div class="pointer-events-none absolute inset-0 rounded-lg border-2 border-indigo-600" aria-hidden="true" />
                <div class="absolute inset-x-0 top-0 transform translate-y-px">
                  <div class="flex justify-center transform -translate-y-1/2">
                    <span class="inline-flex rounded-full bg-indigo-600 px-4 py-1 text-base font-semibold text-white"> Most popular </span>
                  </div>
                </div>
                <div class="bg-white rounded-t-lg px-6 pt-12 pb-10">
                  <div>
                    <h3 class="text-center text-3xl tracking-tight font-semibold text-gray-900 sm:-mx-6" id="tier-growth">Growth</h3>
                    <div class="mt-4 flex items-center justify-center">
                      <span class="px-3 flex items-start text-6xl tracking-tight text-gray-900 sm:text-6xl">
                        <span class="mt-2 mr-2 text-4xl tracking-tight font-medium"> $ </span>
                        <span class="font-bold"> 149 </span>
                      </span>
                      <span class="text-2xl font-medium text-gray-500"> /month </span>
                    </div>
                  </div>
                </div>
                <div class="border-t-2 border-gray-100 rounded-b-lg pt-10 pb-8 px-6 bg-gray-50 sm:px-10 sm:py-10">
                  <ul role="list" class="space-y-4">
                    <li v-for="feature in growthFeatures" :key="feature" class="flex items-start">
                      <div class="flex-shrink-0">
                        <CheckIcon class="flex-shrink-0 h-6 w-6 text-green-500" aria-hidden="true" />
                      </div>
                      <p class="ml-3 text-base font-medium text-gray-500">
                        {{ feature }}
                      </p>
                    </li>
                  </ul>
                  <div class="mt-10">
                    <div class="rounded-lg shadow-md">
                      <a href="#" class="block w-full text-center rounded-lg border border-transparent bg-indigo-600 px-6 py-4 text-xl leading-6 font-medium text-white hover:bg-indigo-700" aria-describedby="tier-growth"> Start your trial </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="mt-10 mx-auto max-w-md lg:m-0 lg:max-w-none lg:col-start-6 lg:col-end-8 lg:row-start-2 lg:row-end-3">
              <div class="h-full flex flex-col rounded-lg shadow-lg overflow-hidden lg:rounded-none lg:rounded-r-lg">
                <div class="flex-1 flex flex-col">
                  <div class="bg-white px-6 py-10">
                    <div>
                      <h3 class="text-center text-2xl font-medium text-gray-900" id="tier-scale">Scale</h3>
                      <div class="mt-4 flex items-center justify-center">
                        <span class="px-3 flex items-start text-6xl tracking-tight text-gray-900">
                          <span class="mt-2 mr-2 text-4xl tracking-tight font-medium"> $ </span>
                          <span class="font-bold"> 349 </span>
                        </span>
                        <span class="text-xl font-medium text-gray-500"> /month </span>
                      </div>
                    </div>
                  </div>
                  <div class="flex-1 flex flex-col justify-between border-t-2 border-gray-100 p-6 bg-gray-50 sm:p-10 lg:p-6 xl:p-10">
                    <ul role="list" class="space-y-4">
                      <li v-for="feature in scaleFeatures" :key="feature" class="flex items-start">
                        <div class="flex-shrink-0">
                          <CheckIcon class="flex-shrink-0 h-6 w-6 text-green-500" aria-hidden="true" />
                        </div>
                        <p class="ml-3 text-base font-medium text-gray-500">
                          {{ feature }}
                        </p>
                      </li>
                    </ul>
                    <div class="mt-8">
                      <div class="rounded-lg shadow-md">
                        <a href="#" class="block w-full text-center rounded-lg border border-transparent bg-white px-6 py-3 text-base font-medium text-indigo-600 hover:bg-gray-50" aria-describedby="tier-scale"> Start your trial </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { CheckIcon } from '@heroicons/vue/24/outline'

const hobbyFeatures = ['Pariatur quod similique', 'Sapiente libero doloribus', 'Vel ipsa esse repudiandae']
const scaleFeatures = ['Pariatur quod similique', 'Sapiente libero doloribus', 'Vel ipsa esse repudiandae']
const growthFeatures = [
  'Quia rem est sed impedit magnam',
  'Dolorem vero ratione voluptates',
  'Qui sed ab doloribus voluptatem dolore',
  'Laborum commodi molestiae id et fugiat',
  'Nam ut ipsa nesciunt culpa modi dolor',
]
</script>


    <section class="mt-8 md:mt-16">
      <div class="bg-brand-sand py-3 rounded-none md:rounded-2xl container max-w-5xl">
        <Testimonial image="/images/people/grant-headshot.png">
          No founder wants to think about failed payments or has the time to deal with them. Churnkey stepped up and did
          it for us — setting us up quickly and optimizing everything — so we could focus on what we love to do: ship
          fast and grow faster.

          <template v-slot:author>
            Grant Cooper
          </template>
          <template v-slot:title>
            Co-founder of Cometly
          </template>
        </Testimonial>
      </div>
    </section>
    <div class="container max-w-7xl pb-12 mt-8 md:mt-20 sm:pb-16 lg:pb-20">
      <h2 class="text-2xl text-brand-black font-bold mb-4 text-center">Q&#38;A</h2>
      <div class="mt-6">
        <div class="md:grid grid-cols-3 gap-8 gap-y-8 space-y-8 md:space-y-0">
          <div class="my-2">
            <p class="text-lg font-medium text-brand-black">
              What payment providers do you support?
            </p>

            <div class="text-base mt-4 text-gray-500 tracking-wide">
              Stripe, Chargebee, Paddle, and Braintree. We're always adding more. Chat with us if you'd like to prioritize an integration.
            </div>
          </div>
          <div class="my-2">
            <p class="text-lg font-medium text-brand-black">
              Can I cancel at any time?
            </p>

            <div class="text-base mt-4 text-gray-500 tracking-wide">
              Correct. We don't lock you into a contract. You're in full control if you don't believe you're getting
              your money's worth.
            </div>
          </div>
          <div class="my-2">
            <p class="text-lg font-medium text-brand-black">
              Will you help me set it up?
            </p>

            <div class="text-base mt-4 text-gray-500 tracking-wide">
              Absolutely. We're quick to answer questions, and we'll even set up a call to walk you through the install.
              Many of our customers like us to be "on call" while they implement, even though a number of our customers
              have implemented Churnkey within 15-25 minutes.
            </div>
          </div>
          <div class="my-2">
            <p class="text-lg font-medium text-brand-black">
              Can I talk with you about Churnkey now?
            </p>
            <div class="text-base mt-4 text-gray-500 tracking-wide">
              Of course. Chat with us using the black button in the bottom right of this page.
            </div>
          </div>
          <div class="my-2">
            <p class="text-lg font-medium text-brand-black">
              What does it take to implement?
            </p>
            <div class="text-base mt-4 text-gray-500 tracking-wide">
              You can set Churnkey up in as little as 15 minutes (we've seen it happen). If you get fancier with
              segmentation or test environments, that adds a bit of overhead.
              <a class="text-brand-blue" href="https://docs.churnkey.co/installing-churnkey"
                >Check out our documentation</a
              >.
            </div>
          </div>
          <div class="my-2">
            <p class="text-lg font-medium text-brand-black">
              How do you calculate pricing?
            </p>
            <div class="text-base mt-4 text-gray-500 tracking-wide">
              At the end of every month, we calculate your monthly recurring revenue and bill you based on what your payment processor
              reports. We also offer fixed pricing for longer terms. 
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { format } from 'd3';
import Testimonial from '@/components/UI/Testimonial.vue';

const meta = {
  title: `Pricing | Churnkey`,
  description: `Churnkey handles the heavy lifting for your SaaS's offboarding experience. One line of code cuts churn in minutes thanks to dynamic deals, session recording, insights and more. Book a demo or try it free.`,
  image: 'https://churnkey.co/img/og-image-22.jpg',
};

const tiers = [
  { floorMrr: 0, ceilMrr: 30000, floorPrice: 95, ceilPrice: 170 },
  { floorMrr: 30000, ceilMrr: 100000, floorPrice: 265, ceilPrice: 405 },
  { floorMrr: 100000, ceilMrr: 1000000, floorPrice: 495, ceilPrice: 1995 },
  { floorMrr: 1000000, ceilMrr: null, floorPrice: 1995, ceilPrice: 1995 },
];

export default {
  name: 'Pricing',
  components: {
    Testimonial,
  },
  methods: {
    scheduleCall() {
      // eslint-disable-next-line no-undef
      SavvyCal('open', { link: 'churnkey-team/demo', metadata: { page: window.location.pathname }, theme: 'os' });
    },
    formatTooltip(value) {
      if (value < this.maxMrr) {
        return `${format('($,.0f')(value)} MRR`;
      }
      return `${format('($,.0f')(this.maxMrr)}+ MRR`;
    },
    formatMoney(value) {
      return `${format('($,.0f')(value)}`;
    },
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

<script setup>
// import { CheckIcon } from '@heroicons/vue/24/outline'

const hobbyFeatures = ['Pariatur quod similique', 'Sapiente libero doloribus', 'Vel ipsa esse repudiandae']
const scaleFeatures = ['Pariatur quod similique', 'Sapiente libero doloribus', 'Vel ipsa esse repudiandae']
const growthFeatures = [
  'Quia rem est sed impedit magnam',
  'Dolorem vero ratione voluptates',
  'Qui sed ab doloribus voluptatem dolore',
  'Laborum commodi molestiae id et fugiat',
  'Nam ut ipsa nesciunt culpa modi dolor',
]
</script>