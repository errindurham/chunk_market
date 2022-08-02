<template>
  <div>
    <div class="relative">


    <!-- Hero -->
    <section class="relative pt-10">
      <div class="mx-auto max-w-screen-2xl w-full pt-0 pb-0 lg:pb-20 text-center lg:text-left lg:flex">
        <div class="xl:w-1/2 lg:w-3/5 xl:pl-16 px-12 xl:pt-12">
          <p class="text-md font-semibold text-brand-red">
            <img
              class="w-5 align-middle mr-2 -mt-1 inline"
              :src="require(`~/assets/images/samples/features/cancel-flows/sub-brand.svg`)"
            />
            Personalized Cancel Flows
          </p>
          <h1 class="text-4xl md:text-5xl font-semibold text-brand-black my-5 leading-tight">
            Automatically lower cancellations while making customers happier. 
          </h1>
          <h2 class="mt-4 pb-8 text-2xl font-medium text-brand-brown max-w-screen-lg mx-auto">
            Get the best cancel flow in the business and reduce active churn up to 58%. Make customers happier and drive more revenue. We’ll save customers so you can get back to growing.
          </h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <a href="https://app.churnkey.co/register">
                <ck-button size="lg" class="w-full mb-4 mr-4 justify-center">
                  <span class="text-lg font-semibold">
                    Lower Churn
                    <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs"/></span>
                  </span>
                </ck-button>
              </a>
            </div>
            <div>
              <a @click="scheduleCall" class="sm:mb-10">
                <ck-button
                  size="lg"
                  bg="bg-white"
                  color="text-brand-blue"
                  class="text-center text-lg justify-center mb-4 px-16 w-full"
                >
                  <span class="text-lg">
                    Talk to Us
                  </span>
                  <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs"/></span>
                </ck-button>
              </a>
              </div>
          </div>
          <div>
            <div>
              <div class="text-brand-brown font-medium my-6 text-lg text-left inline-block mx-auto">
                <div>
                  <span class="text-brand-green">
                    <font-awesome-icon :icon="['fas', 'check']" class="mr-2" />
                  </span>
                  Reduce cancellations up to 42%
                </div>
                <div class="mt-2">
                  <span class="text-brand-green">
                    <font-awesome-icon :icon="['fas', 'check']" class="mr-2" />
                  </span>
                  Increase customer loyalty at scale
                </div>
                <div class="mt-2">
                  <span class="text-brand-green">
                    <font-awesome-icon :icon="['fas', 'check']" class="mr-2" />
                  </span>
                  Extend LTV every month
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="pl-0 lg:pl-4 xl:w-1/2 lg:w-2/5 sm:pl-6 xl:px-0 xl:m-0 lg:relative">
          <img
            class="hidden xl:inline xl:absolute xl:-right-28 xl:-top-32 xl:w-[34rem] lg:w-[760px] lg:-right-34 lg:-top-28"
            :src="require(`~/assets/images/samples/features/cancel-flows/xl-cancel-hero.svg`)"
            alt="Cancel Flow"
          />
          <img
            class="hidden xl:hidden lg:inline lg:absolute lg:w-[760px] lg:right-2 lg:top-0"
            :src="require(`~/assets/images/samples/features/cancel-flows/lg-cancel-hero.png`)"
            alt="Cancel Flow"
          />
          <img
            class="inline-block lg:hidden w-full mx-auto"
            :src="require(`~/assets/images/samples/features/cancel-flows/sm-cancel-hero.svg`)"
            alt="Cancel Flow"
          />
        </div>
      </div>
    </section>

    </div>
    <!-- Testimonial -->
    <section class="">
      <Testimonial :image="require(`~/assets/images/people/jarvis-headshot.jpg`)">
        Because of Churnkey, our marketing team was able to design the best exit funnel that increases LTV, reduces
        churn, and gives us the right insights to reactivate users.

        <template v-slot:author>
          Austin Distel, <br />
          CMO of Jasper
        </template>
      </Testimonial>
    </section>

    <!-- Preamble -->
    <div class="container max-w-screen-xl mt-8 mb-16 lg:px-36">
      <p class="md:text-4xl text-2xl font-semibold">
        Cancel buttons are blunt instruments.
        <span class="text-brand-purple">And they're capping your subscription business' revenue</span>. Why suppress your long-term growth when you have Churnkey? Every cancellation attempt is
        <span class="text-brand-green">an opportunity to craft a better relationship with your customer</span>. When you
        do that, you'll build a bigger SaaS business.
      </p>
    </div>

    <!-- Transition -->
    <div class="container max-w-screen-xl my-20 md:visible text-center">
      <p class="md:text-5xl text-3xl font-semibold text-center text-brand-black">
        In less than an hour, your <span class="text-brand-green">customer-obsessed team</span> can give your cancel button magic powers 👇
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
                    Modern Practices Without Dark Patterns
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-bold text-brand-black">
                    Achieve the unthinkable: attain a positive cancellation experience for everyone
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    When you deploy cancel flows, both your customers and your company benefit from the patterns established by massive tech companies. We've distilled only the best, most positive practices to guide your business into retention nirvana.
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
                  class="w-full  lg:absolute lg:left-0 lg:h-full lg:w-auto lg:max-w-none"
                  src="~/assets/images/samples/features/failed-payments/benefit-personalized.png"
                  alt="Effortless Personalization Done For You"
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
                  Unique Dialogues at Scale
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-bold text-brand-black">
                    Recognize that every cancellation is different with automated personalization
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    By automatically identifying what makes each customer unique, Churnkey helps you recognize and even empathize with every possible situation and respond accordingly. We'll help you assemble the most meaningful variables to your business and help you build flows around them.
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
                  class="w-full lg:absolute lg:right-0 lg:h-full lg:w-auto lg:max-w-none"
                  src="~/assets/images/samples/features/failed-payments/retries.svg"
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
                  Customer Base Equilibrium
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-bold text-brand-black">
                    Discover what customers value most about your product & understand how to keep them around
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    From targeted offers to 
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
                  class="w-full lg:absolute lg:left-0 lg:h-full lg:w-auto lg:max-w-none"
                  src="~/assets/images/samples/features/failed-payments/customization.png"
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
                  class="w-full lg:absolute lg:right-0 lg:h-full lg:w-auto lg:max-w-none"
                  src="~/assets/images/samples/features/failed-payments/all-churn.png"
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
                  class="w-full lg:absolute lg:left-0 lg:h-full lg:w-auto lg:max-w-none"
                  src="~/assets/images/samples/features/failed-payments/chaos.png"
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
                  class="w-full lg:absolute lg:right-0 lg:h-full lg:w-auto lg:max-w-none"
                  src="~/assets/images/samples/features/failed-payments/free.png"
                  alt="ALT TEXT"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>

    <!-- Example Content With a Video -->
    <div class="container max-w-screen-xl mt-8 mb-16 lg:px-36">
      <p class="md:text-4xl text-2xl font-semibold">
        Every time a customer hits that cancel button,
        <span class="text-brand-purple"
          >you can offer something that would work better for them (and better for your business)</span
        >. Calculate the best deal in real time, based on factors like lifetime value, subscription tier, and more.
      </p>
      <p class="md:text-4xl text-2xl mt-8 font-semibold text-brand-black">
        Churnkey exists to make your subscription business more money. And we know it works. On average,
        <span class="text-brand-green">our customers extend LTV by over 26%</span>. So if you want to run a healthier
        subscription business, let’s begin. We're already protecting over $240 million in ARR.
      </p>
    </div>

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
  title: `Personalized Cancel Flows Lower Churn Automatically | Churnkey`,
  description: 'Get the best cancel flow in the business and reduce cancellations up to 42%.',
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
