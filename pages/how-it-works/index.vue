<template>
  <div>
    <main class="lg:relative bg-[#FCF7F3] max-w-7xl mx-auto xl:rounded-3xl lg:mt-12">
      <div class="mx-auto max-w-7xl w-full pt-12 pb-12 text-center lg:py-24 lg:text-left">
        <div class="px-8 lg:px-14 lg:w-3/5">

          <h1 class="text-4xl font-semibold text-brand-black leading-normal">
            <span class="block xl:inline"
              >The only platform that 
              {{ ' ' }}
              <span class="block text-brand-purple xl:inline">fixes every type of churn for you.</span>
            </span>
          </h1>
          <p class="mt-3 max-w-md mx-auto text-lg text-brand-brown sm:text-xl md:mt-5 md:max-w-4xl">
            <span class="font-semibold text-brand-green">Supercharge all aspects of customer retention</span>, 
            optimize your company’s growth. Keep more customers with personalized cancel flows, recover failed payments,
            and inform customer-driven product development.
          </p>
          <div class="mt-10 sm:flex sm:justify-center lg:justify-start">
            <div class="rounded-md shadow">
              <a
                href="https://app.churnkey.co/register"
                class="cursor-pointer w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-semibold rounded-md text-white bg-brand-blue hover:bg-brand-blue-700 md:py-4 md:text-lg md:px-10"
              >
                Reduce Churn Now
                <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" /> </span>
              </a>
            </div>
            <div class="mt-3 rounded-md shadow sm:mt-0 sm:ml-3">
              <a
              href="/schedule-a-demo/"
                class="w-full cursor-pointer flex items-center justify-center px-8 py-3 border border-transparent text-base font-semibold rounded-md text-brand-blue bg-white hover:bg-gray-50 md:py-4 md:text-lg md:px-10"
              >
                Talk With Us
                <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs"/></span>
              </a>
            </div>
          </div>
        </div>
      </div>
      <div
        class="relative w-full lg:absolute lg:inset-y-0 lg:right-0 lg:w-2/5 lg:h-full bg-cover bg-center bg-color-[#FCF7F3] bg-[url('~/assets/images/samples/new-index-hero-bg.png')] border-l-2 border-brand-sand align-middle py-12 md:py-20 pl-10 rounded-tr-3xl rounded-br-3xl"
      >
        <div class="align-middle">
          <dl class="space-y-10">
            <div class="relative">
              <h2 class="text-brand-black font-semibold text-2xl mb-6">Our typical customer...</h2>
              <dt class="align-middle">
                <div
                  class="absolute flex items-center justify-center h-10 w-10 rounded-full bg-brand-green text-white "
                >
                  <img class="text-white h-1/3" src="~/static/images/samples/index/triangle-dn.png" alt="" />
                </div>
                <p class="ml-14 text-lg leading-6 font-medium text-brand-brown pt-2">
                  Lowers cancellations up to 51%
                </p>
              </dt>
            </div>
          </dl>
          <dl class="mt-10 space-y-10">
            <div class="relative">
              <dt>
                <div
                  class="absolute flex items-center justify-center h-10 w-10 rounded-full bg-brand-yellow text-white"
                >
                  <img class="text-white h-1/3" src="~/static/images/samples/index/triangle-up.png" alt="" />
                </div>
                <p class="ml-14 text-md md:text-lg leading-6 font-medium text-brand-brown pt-2">
                  Recovers up to 89% of failed payments
                </p>
              </dt>
            </div>
          </dl>
          <dl class="mt-10 space-y-10">
            <div class="relative">
              <dt>
                <div
                  class="absolute flex items-center justify-center h-10 w-10 rounded-full bg-brand-purple text-white"
                >
                  <img class="text-white h-1/3" src="~/static/images/samples/index/triangle-up.png" alt="" />
                </div>
                <p class="ml-14 text-md md:text-lg leading-6 font-medium text-brand-brown pt-2">
                  Saves thousands on retention programs
                </p>
              </dt>
            </div>
          </dl>
          <dl class="mt-10 space-y-10">
            <div class="relative">
              <dt>
                <div class="absolute flex items-center justify-center h-10 w-10 rounded-full bg-brand-blue text-white">
                  <img class="text-white h-1/3" src="~/static/images/samples/index/triangle-up.png" alt="" />
                </div>
                <p class="ml-14 text-md md:text-lg leading-6 font-medium text-brand-brown pt-2">
                  Increases customer LTV by 28%
                </p>
              </dt>
            </div>
          </dl>
          <dl class="mt-10 space-y-10">
            <div class="relative">
              <dt>
                <div class="absolute flex items-center justify-center h-10 w-10 rounded-full  bg-brand-red text-white">
                  <img class="text-white h-1/3" src="~/static/images/samples/index/triangle-up.png" alt="" />
                </div>
                <p class="ml-14 text-md md:text-lg leading-6 font-medium text-brand-brown pt-2">Boosts MRR by 14%</p>
              </dt>
            </div>
          </dl>
        </div>
      </div>
    </main>

    <!-- Logocloud -->
    <div class="container max-w-screen-xl mt-20 text-center">
      <p class="text-2xl md:text-2xl text-brand-black font-bold uppercase tracking-widest">
        Handling retention for these <span class="text-brand-green">customer-obsessed teams</span>...
      </p>
    </div>

    <template>
      <div class="bg-white">
        <div class="max-w-screen-xl mx-auto pt-12 px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-2 gap-8 md:grid-cols-6 lg:grid-cols-5">
            <div class="col-span-1 flex justify-center md:col-span-2 lg:col-span-1">
              <nuxt-img placeholder class="h-7" src="/images/logocloud/jasper.svg" alt="Jasper" />
            </div>
            <div class="col-span-1 flex justify-center md:col-span-2 lg:col-span-1">
              <nuxt-img placeholder class="h-8" src="/images/logocloud/savvycal.svg" alt="SavvyCal" />
            </div>
            <div class="col-span-1 flex justify-center md:col-span-2 lg:col-span-1">
              <nuxt-img placeholder class="h-8" src="/images/logocloud/copy.ai.svg" alt="Copy.ai" />
            </div>
            <div class="col-span-1 flex justify-center md:col-span-2 lg:col-span-1 inline-block md:hidden lg:inline-block">
              <nuxt-img placeholder class="h-8" src="/images/logocloud/simplepoll.svg" alt="Simple Poll" />
            </div>
            <div class="col-span-2 flex justify-center md:col-span-2 lg:col-span-1 hidden lg:inline-block">
              <nuxt-img placeholder class="h-7" src="/images/logocloud/cometly.svg" alt="Cometly" />
            </div>
          </div>
        </div>
      </div>
      <div class="bg-white">
        <div class="max-w-screen-xl mx-auto pt-12 px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-2 gap-8 md:grid-cols-6 lg:grid-cols-5">
            <div class="col-span-1 flex justify-center md:col-span-2 lg:col-span-1">
              <nuxt-img placeholder class="h-7" src="/images/logocloud/explodingtopics.svg" alt="Exploding Topics" />
            </div>
            <div class="col-span-1 flex justify-center md:col-span-2 lg:col-span-1">
              <nuxt-img placeholder class="h-8" src="/images/logocloud/faredrop.svg" alt="Faredrop" />
            </div>
            <div class="col-span-1 flex justify-center md:col-span-2 lg:col-span-1">
              <nuxt-img placeholder class="h-6" src="/images/logocloud/hostifi.png" alt="HostiFi" />
            </div>
            <div class="col-span-1 flex justify-center md:col-span-2 lg:col-span-1 inline-block md:hidden lg:inline-block">
              <nuxt-img placeholder class="h-8" src="/images/logocloud/tweet-hunter.svg" alt="Tweet Hunter" />
            </div>
            <div class="col-span-2 flex justify-center md:col-span-2 lg:col-span-1 hidden lg:inline-block">
              <nuxt-img placeholder class="h-8" src="/images/logocloud/hypefury.png" alt="Hypefury" />
            </div>
          </div>
        </div>
      </div>
    </template>

    <!-- Testimonial -->
    <section class="">
      <Testimonial image="/images/people/jarvis-headshot.jpg">
        Because of Churnkey, our marketing team was able to design the best exit funnel that increases LTV, reduces
        churn, and gives us the right insights to reactivate users.

        <template v-slot:author>
          Austin Distel
        </template>
        <template v-slot:title>
          CMO of Jasper
        </template>
      </Testimonial>
    </section>

    <!-- Transition & Overview -->
    <div class="container max-w-screen-xl md:visible text-center">
      <h2 class="md:text-5xl text-3xl font-semibold text-center text-brand-black">
          We’re everything your <span class="text-brand-green">customer-obsessed team</span> needs to improve retention, automatically.
        </h2>
      <div class="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
        <dl class="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
          <div class="flex flex-col text-left">
            <dt class="text-base font-semibold leading-">
              <div class="mb-6 flex h-10 w-10 rounded-lg">
                <img src="~/static/images/brand/nav-cancel-flows.svg" />
              </div>
              Personalized Cancel Flows
            </dt>
            <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
              <p class="flex-auto">Lower cancellations automatically while making customers happier and driving more revenue. Use the best cancel flow in the business and reduce active churn up to 51%.</p>
              <p class="mt-6">
                <a href="/feature/cancel-flows" class="text-base font-semibold leading-7 text-indigo-600">Learn more <span aria-hidden="true">→</span></a>
              </p>
            </dd>
          </div>
          <div class="flex flex-col text-left">
            <dt class="text-base font-semibold leading-7 text-brand-black">
              <div class="mb-6 flex h-10 w-10 rounded-lg">
                <img src="~/static/images/brand/nav-recovery.svg" />
              </div>
              Modern Payment Recovery
            </dt>
            <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
              <p class="flex-auto">Get paid before it's too late, without having to become a payment recovery expert. Optimized by AI models, ready to go in minutes. Recover up to 89% of failed payments.</p>
              <p class="mt-6">
                <a href="/feature/dunning" class="text-base font-semibold leading-7 text-indigo-600">Learn more <span aria-hidden="true">→</span></a>
              </p>
            </dd>
          </div>
          <div class="flex flex-col text-left">
            <dt class="text-base font-semibold leading-7 text-brand-black">
              <div class="mb-6 flex h-10 w-10 rounded-lg">
                <img src="~/static/images/brand/nav-insights.svg" />
              </div>
              Powerful Metrics
            </dt>
            <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
              <p class="flex-auto">See how healthy your customer base is at a glance. Understand the top reasons why they leave your product and what made them stay. Keep an eye on accounts that seem to be thinking about leaving.</p>
              <p class="mt-6">
                <a href="/feature/cancellation-insights" class="text-base font-semibold leading-7 text-indigo-600">Learn more <span aria-hidden="true">→</span></a>
              </p>
            </dd>
          </div>
          <div class="flex flex-col text-left">
            <dt class="text-base font-semibold leading-7 text-brand-black">
              <div class="mb-6 flex h-10 w-10 rounded-lg">
                <img src="~/static/images/brand/nav-timelines.svg" />
              </div>
              Customer Timelines
            </dt>
            <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
              <p class="flex-auto">See how customers respond over time to invoices, offers, price changes, and more. It's the essential link between your billing and customer success initiatives.</p>
              <p class="mt-6">
                <a href="/feature/customer-timelines" class="text-base font-semibold leading-7 text-indigo-600">Learn more <span aria-hidden="true">→</span></a>
              </p>
            </dd>
          </div>
          <div class="flex flex-col text-left">
            <dt class="text-base font-semibold leading-7 text-brand-black">
              <div class="mb-6 flex h-10 w-10 rounded-lg">
                <img src="~/static/images/brand/nav-insight-ai.svg" />
              </div>
              Insights AI Sentiment Analysis
            </dt>
            <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
              <p class="flex-auto">Get endless product ideas without having to hire a team of data scientists. Make our Insights AI and years of customer data analysis work for your team, saving you time and informing your product decisions.</p>
              <p class="mt-6">
                <a href="/feature/customer-insights-ai" class="text-base font-semibold leading-7 text-indigo-600">Learn more <span aria-hidden="true">→</span></a>
              </p>
            </dd>
          </div>
          <div class="flex flex-col text-left">
            <dt class="text-base font-semibold leading-7 text-brand-black">
              <div class="mb-6 flex h-10 w-10 rounded-lg">
                <img src="~/static/images/brand/nav-managed.svg" />
              </div>
              Managed For You
            </dt>
            <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
              <p class="flex-auto">Improve retention without the time sink. You've got other things to do. Just install Churnkey with our help and we'll take it from there.
</p>
              <p class="mt-6">
                <a href="/feature/managed-accounts" class="text-base font-semibold leading-7 text-indigo-600">Learn more <span aria-hidden="true">→</span></a>
              </p>
            </dd>
          </div>
        </dl>
      </div>
    </div>



    <!-- Testimonial -->
    <section>
      <Testimonial image="/images/people/impeccable-investor-headshot.jpg">
        Over the last 45 days, I've been able to lower churn by over 40% thanks to Churnkey's cancellation survey and
        win-back offers. As a super busy CEO, I love how simple Churnkey makes it to integrate, manage, and track. I'm
        just surprised my churn has dropped that fast.

        <template v-slot:author>
          Austin Bouley
        </template>
        <template v-slot:title>
          CEO of Impeccable Investor
        </template>
      </Testimonial>
    </section>

    <section class="mt-0 pb-16">
      <call-to-action></call-to-action>
    </section>
  </div>
</template>

<script>
import CallToAction from '@/components/UI/CallToAction.vue';
import Features from '@/components/UI/Features.vue';
import Testimonial from '@/components/UI/Testimonial.vue';

const meta = {
  title: `How It Works | Churnkey`,
  description: 'Supercharge all aspects of customer retention a nd optimize company growth. Keep more customers with personalized cancel flows, recover failed payments, and inform customer-driven product development.',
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
    scheduleCall() {
      // eslint-disable-next-line no-undef
      SavvyCal('open', { link: 'churnkey-team/product-demo', metadata: { page: window.location.pathname }, theme: 'os' });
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
