<template>
  <div>
    <!-- Hero -->
    <section
      class="relative pb-32 -mb-32 md:-mb-16 lg:pt-10 bg-no-repeat bg-cover bg-center lg:bg-stretch"
      :style="{ backgroundImage: 'url(' + require('~/assets/images/brand/bg-flow.png') + ')' }"
    >
      <div class="mx-auto max-w-screen-2xl w-full sm:pt-16 pt-0 pb-20 text-center lg:text-left lg:flex">
        <div class="px-4 lg:w-1/2 sm:px-8 xl:pr-16">
          <!-- <img
            class="inline h-12"
            :src="require(`~/assets/images/brand/badge-stripe-verified.svg`)"
            alt="Churnkey is a stripe verified partner"
          /> -->
          <div
            class="rounded-md px-6 py-4 sm:inline-flex inline-block bg-transparent sm:bg-white font-semibold sm:mb-5 mb-0"
          >
            <div
              class="rounded-full px-6 py-1 sm:inline-flex inline-block rounded-md bg-purple-500 text-purple-100 text-sm font-semibold"
            >
              Launch
            </div>
            <div class="rounded-full pl-3 py-1 sm:inline-flex inline-block font-semibold">
              <nuxt-link to="/blog/launch-insight-ai-for-customer-feedback-analysis" class="text-brand-black">
                Modern payment recovery for modern companies
                <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs"/></span>
              </nuxt-link>
            </div>
          </div>
          <h1 class="text-4xl md:text-5xl font-semibold text-brand-black my-5 leading-tight">
            <!-- In 30 minutes, you could grow lifetime ARR by 30%. -->
            Spend time building your product. We'll handle retention for you.
          </h1>
          <p class="mt-4 pb-8 text-2xl font-medium text-brand-brown max-w-screen-lg mx-auto">
           The best companies trust Churnkey to automate all things retention: personalizing cancel flows, recovering failed payments, and learning from customer feedback at scale.
          </p>
          <div>
            <a href="https://app.churnkey.co/register">
              <ck-button size="lg" class="max-w-full mr-4 mb-4">
                <span class="px-16 xl:px-4 text-center text-lg font-semibold whitespace-nowrap">
                  Start Now
                  <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs"/></span>
                </span>
              </ck-button>
            </a>

            <a @click="scheduleCall" class="hidden xl:inline lg:inline md:inline mt-4 sm:mt-0">
              <ck-button size="lg" bg="bg-white" color="text-brand-blue" border="none">
                <span class="px-4 text-center text-lg font-semibold text-brand-blue">
                  Schedule a Demo
                </span>
              </ck-button>
            </a>

            <div>
              <div class="text-brand-brown font-medium my-6 text-lg text-left inline-block mx-auto">
                <div>
                  <font-awesome-icon :icon="['fas', 'check']" class="mr-2" />
                  Reduce cancellations up to 42%
                </div>
                <div class="mt-2">
                  <font-awesome-icon :icon="['fas', 'check']" class="mr-2" />
                  Recover up to 56% of failed payments
                </div>
                <div class="mt-2">
                  <font-awesome-icon :icon="['fas', 'check']" class="mr-2" />
                  Uncover product ideas at scale without data scientists
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="lg:w-1/2">
          <img
            class="px-6 w-full"
            :src="require(`~/assets/images/samples/dashboard-hero-large.svg`)"
            alt="Preview of Churnkey dashboard"
          />
        </div>
      </div>
    </section>

    <!-- Logocloud -->
    <div class="container max-w-screen-xl mt-10 md:visible sm:invisible text-center">
      <p class="text-lg md:text-xl text-brand-brown font-semibold">
        <br /><br />
        Automating retention for these customer-obsessed teams...
      </p>
    </div>

    <template>
      <!-- <div class="bg-white">
        <div class="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-4">
            <div class="col-span-1 flex justify-center md:col-span-1 lg:col-span-1">
              <img class="h-8" :src="require(`~/assets/images/logocloud/savvycal.svg`)" alt="SavvyCal" />
            </div>
            <div class="col-span-1 flex justify-center md:col-span-1 lg:col-span-1">
              <img class="h-8" :src="require(`~/assets/images/logocloud/copy.ai.svg`)" alt="Copy.ai" />
            </div>
            <div class="col-span-1 flex justify-center md:col-span-1   lg:col-span-1">
              <img class="h-8" :src="require(`~/assets/images/logocloud/podomatic.svg`)" alt="Podomatic" />
            </div>
            <div class="col-span-1 flex justify-center md:col-span-1 lg:col-span-1">
              <img class="h-8" :src="require(`~/assets/images/logocloud/hypefury.png`)" alt="Hypefury" />
            </div>
          </div>
        </div>
      </div> -->
      <div class="bg-white">
        <div class="max-w-screen-xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-2 gap-8 md:grid-cols-6 lg:grid-cols-5">
            <div class="col-span-1 flex justify-center md:col-span-2 lg:col-span-1">
              <img class="h-8" :src="require(`~/assets/images/logocloud/savvycal.svg`)" alt="SavvyCal" />
            </div>
            <div class="col-span-1 flex justify-center md:col-span-2 lg:col-span-1">
              <img class="h-8" :src="require(`~/assets/images/logocloud/copy.ai.svg`)" alt="Copy.ai" />
            </div>
            <div class="col-span-1 flex justify-center md:col-span-2 lg:col-span-1">
              <img class="h-8" :src="require(`~/assets/images/logocloud/hypefury.png`)" alt="Hypefury" />
            </div>
            <div class="col-span-1 flex justify-center md:col-span-3 lg:col-span-1">
              <img class="h-8" :src="require(`~/assets/images/logocloud/podomatic.svg`)" alt="Podomatic" />
            </div>
            <div class="col-span-2 flex justify-center md:col-span-3 lg:col-span-1">
              <img class="h-8" :src="require(`~/assets/images/logocloud/roadtrippers.svg`)" alt="Roadtrippers" />
            </div>
          </div>
        </div>
      </div>
    </template>

    <!-- Testimonial -->
    <template>
      <div class="container max-w-screen-lg mt-12 mb-4 sm:my-12">
        <div class="md:grid grid-cols-4">
          <div class="hidden md:flex justify-center">
            <img class="rounded-full h-full max-h-28" :src="require(`~/assets/images/people/jarvis-headshot.jpg`)" />
          </div>
          <div class="col-span-3 text">
            <p class="text-xl text-brand-black font-semibold">
              Because of Churnkey, our marketing team was able to design the best exit funnel that increases LTV,
              reduces churn, and gives us the right insights to reactivate users.
            </p>
            <div class="flex justify-between items-end mt-6 md:mt-8">
              <img
                class="hidden rounded-full h-full max-h-28"
                :src="require(`~/assets/images/people/jarvis-headshot.jpg`)"
              />
              <div class="text-brand-brown font-semibold">
                Austin Distel, <br />
                CMO of Jasper
              </div>
              <div>
                <img :src="require(`~/assets/images/brand/quotation-mark.svg`)" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>

    <!-- Stripe Connect -->
    <section>
      <div class="container max-w-screen-xl mt-24 mb-18 lg:px-40">
        <p class="md:text-4xl text-2xl font-semibold text-brand-black">
          Cancel buttons are blunt instruments.
          <span class="text-brand-purple">And they're capping your SaaS' growth.</span> Why suppress your long-term
          growth when you have Churnkey? Every cancellation attempt is an
          <span class="text-brand-green">opportunity to craft a better relationship with your customer</span>. When you
          do that, you'll build a bigger SaaS business. Here’s how 👇
        </p>
      </div>

      <div class="container max-w-screen-xl pb-4 my-20 bg-brand-sand lg:rounded-3xl font-medium">
        <div class="container text-center max-w-3xl pt-12">
          <!-- <img class="inline" :src="require(`~/assets/images/brand/stripe-to-churnkey.svg`)" /> -->

          <p class="text-lg md:text-xl text-center leading-normal">
            Connect your payment provider and plug Churnkey into your Cancel button. It takes only minutes.
          </p>

          <img class="inline mt-8 mb-12" :src="require(`~/assets/images/brand/squiggle.svg`)" />
        </div>

        <div class="container max-w-6xl">
          <div class="md:grid md:grid-cols-5 text-xl">
            <div class="col-span-2 mb-26">
              <img class="min-w-full" :src="require(`~/assets/images/samples/cancel-start-large.svg`)" />

              <p class="text-lg md:text-xl">
                When a customer attempts to cancel their subscription, your custom-built Churnkey flow launches.
              </p>
            </div>

            <div class="hidden md:block relative">
              <img
                class="min-w-full absolute -ml-4 top-24"
                style="width: 120%; max-width: none !important"
                :src="require(`~/assets/images/brand/connector-cancel-to-offer.svg`)"
              />
              <img
                class="w-32 absolute bottom-0 -mb-4 right-4"
                :src="require(`~/assets/images/brand/connector-offer-to-sankey.svg`)"
              />
            </div>

            <div class="col-span-2 mb-12 mt-12 md:mt-32">
              <img class="min-w-full" :src="require(`~/assets/images/samples/personalized-offers.svg`)" />

              <p class="text-lg md:text-xl">
                Personalized offers are dynamically presented based on customer history and the rules you define.
              </p>
            </div>

            <div class="col-span-5 hidden md:block">
              <img class="min-w-full" :src="require(`~/assets/images/samples/combo-how-it-works-end.svg`)" />
            </div>

            <div class="col-span-3 mb-12 md:-mt-20 lg:-mt-28 xl:-mt-32 md:pr-20">
              <img class="md:hidden min-w-full" :src="require(`~/assets/images/samples/partial-sankey-small.svg`)" />

              <p class="text-lg md:text-xl">
                Track your reduced churn, the customers you’ve won back, which offers perform best, why customers leave,
                and more. See who's thinking of leaving and which cohorts are more or less receptive to certain offers.
              </p>
            </div>

            <div class="col-span-2 mb-12 md:-ml-12">
              <img class="md:hidden min-w-full" :src="require(`~/assets/images/samples/recording-large.svg`)" />

              <p class="text-lg md:text-xl">
                Play back every cancellation session as if you witnessed it real-time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Main content -->
    <section>
      <div class="container max-w-screen-xl my-20 lg:px-36">
        <p class="md:text-4xl text-2xl font-semibold">
          Churnkey exists to make your SaaS business more money. And we know it works. On average,
          <span class="text-brand-green">our customers extend LTV by over 26%</span>. So if you want to run a healthier
          SaaS business, let’s begin. We're already protecting over $30 million in ARR.
        </p>
      </div>

      <div class="container max-w-screen-xl">
        <div style="position: relative; padding-bottom: 66.66666666666666%; height: 0;">
          <iframe
            class="rounded-3xl"
            src="https://www.youtube.com/embed/qENDLtc8aro"
            style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          ></iframe>
        </div>
      </div>

      <div class="container max-w-screen-xl mt-8 text-center">
        <p class="text-lg md:text-xl text-brand-brown font-semibold">
          Go ahead. Experience a Churnkey cancellation flow all for yourself.
        </p>
      </div>

      <!-- Testimonial -->
      <section>
        <Testimonial :image="require(`~/assets/images/people/paperbell-headshot.jpg`)">
          Churnkey pays for itself instantly. Very clever product.

          <template v-slot:author>
            Laura Roeder, <br />
            Founder of Paperbell
          </template>
        </Testimonial>
      </section>

      <logo-divider />

      <!-- Segmentation -->
      <div class="container max-w-screen-xl mt-12 mb-16 lg:px-36">
        <p class="md:text-4xl text-2xl font-semibold  md:leading-snug text-brand-red">
          Customer Segmentation
        </p>

        <p class="md:text-4xl text-2xl font-semibold  md:leading-snug">
          Target specific customers and serve up unique cancel flows for each of them.
        </p>

        <img class="w-full my-4" :src="require(`~/assets/images/samples/feature-hero-segments.svg`)" />

        <p class="text-xl md:text-2xl text-brand-brown font-semibold">
          Free trial? Yearly subscription? Already applied a coupon? Churnkey is aware of the
          <span class="text-brand-black">nuance within your customer base</span>
          and adapts accordingly. After all, someone who signed up yesterday should be spoken to differently from a
          customer who’s been a paying subscriber for years.
          <nuxt-link to="/feature/customer-segmentation" class="text-brand-blue">
            Learn More
            <font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
          </nuxt-link>
        </p>
      </div>

      <logo-divider />

      <!-- Dynamic Deals -->
      <div class="container max-w-screen-xl mt-12 mb-16 lg:px-36">
        <p class="md:text-4xl text-2xl font-semibold  text-brand-red">
          Deals That Appeal
        </p>

        <p class="md:text-4xl text-2xl font-semibold font-semibold">
          Offer a series of incentives for customers to stay. Pauses, coupons, chat, phone support, and more.
        </p>

        <img class="w-full my-4" :src="require(`~/assets/images/samples/feature-hero-offers.svg`)" />

        <p class="text-xl md:text-2xl text-brand-brown font-semibold">
          Right customer, right message, right time.
          <span class="text-brand-black">Dynamically trigger</span>
          deals and interventions based on variables like lifetime value, subscription tier, loyalty, and more.
          <nuxt-link to="/feature/dynamic-offers" class="text-brand-blue">
            Learn More
            <font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
          </nuxt-link>
        </p>
      </div>

      <logo-divider />

      <!-- Session Recordings -->
      <div class="container max-w-screen-xl mt-12 mb-16 lg:px-36">
        <p class="md:text-4xl text-2xl font-semibold text-brand-red">
          Session Recordings
        </p>

        <p class="md:text-4xl text-2xl font-semibold">
          Watch which offers work, and which ones need work.
        </p>

        <video controls class="rounded-3xl my-4">
          <source src="~/assets/demo-session.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        <p class="text-xl md:text-2xl text-brand-brown font-semibold">
          See how every customer reacts,
          <span class="text-brand-black">in real-time session recordings</span>, to the offers you present to them.
          Watch what gives them pause and what makes them pause, so you can tune your offboarding experiences.
          <nuxt-link to="/feature/session-recordings" class="text-brand-blue">
            Learn More
            <font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
          </nuxt-link>
        </p>
      </div>

      <logo-divider />

      <!-- Actionable Insights -->
      <div class="container max-w-screen-xl mt-12 mb-16 lg:px-36">
        <p class="md:text-4xl text-2xl font-semibold text-brand-red">
          Actionable <span class="hidden md:inline">Customer</span> Insights
        </p>

        <p class="md:text-4xl text-2xl font-semibold  md:leading-snug">
          Understand why customers leave, see which deals they take, and figure out how to improve your product.
        </p>

        <img class="w-full my-4" :src="require(`~/assets/images/samples/feature-hero-insights-v2.svg`)" />

        <p class="text-xl md:text-2xl text-brand-brown font-semibold">
          See how healthy your customer base is at a glance. Understand the top reasons
          <span class="text-brand-black">why they leave</span>
          your product and
          <span class="text-brand-black">what made them stay</span>. Keep an eye on accounts that seem to be thinking
          about leaving.
          <nuxt-link to="/feature/cancellation-insights" class="text-brand-blue">
            Learn More
            <font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
          </nuxt-link>
        </p>
      </div>

      <logo-divider />

      <!-- Real-Time Alerts -->
      <div class="container max-w-screen-xl mt-12 mb-16 lg:px-36">
        <p class="md:text-4xl text-2xl font-semibold  md:leading-snug text-brand-red">
          Real-Time Alerts
        </p>

        <p class="md:text-4xl text-2xl font-semibold  md:leading-snug">
          Keep your finger on the pulse of your customer base with Slack alerts, email notifications and reports.
        </p>

        <img class="w-full my-4" :src="require(`~/assets/images/samples/feature-hero-alerts.svg`)" />

        <p class="text-xl md:text-2xl text-brand-brown font-semibold">
          Worried about a longtime customer’s happiness? Launch a new pricing plan and want to see who’s thinking about
          leaving? Get real-time alerts for every
          <span class="text-brand-black">cancellation attempt, every offer taken, every pause.</span>
        </p>
      </div>

      <logo-divider />

      <!-- No Code Required -->
      <div class="container max-w-screen-xl mt-12 mb-16 lg:px-36">
        <p class="md:text-4xl text-2xl font-semibold  md:leading-snug text-brand-red">
          No Code Required
        </p>

        <p class="md:text-4xl text-2xl font-semibold  md:leading-snug">
          Deploy changes, tweak branding, rewrite copy, create new offers. All on your own.
        </p>

        <img class="w-full my-4" :src="require(`~/assets/images/samples/feature-hero-no-code.svg`)" />

        <p class="text-xl md:text-2xl text-brand-brown font-semibold">
          Connect your payment processor, copy and paste Churnkey's code snippet, and that's it. No more engineering
          help required.
          <span class="text-brand-black">Build and modify your offboarding experience</span>
          whenever you need to.
          <nuxt-link to="/feature/no-code-editor" class="text-brand-blue">
            Learn More
            <font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
          </nuxt-link>
        </p>
      </div>
    </section>

    <div class="container max-w-screen-xl text-center">
      <img class="my-4 inline" :src="require(`~/assets/images/brand/squiggle.svg`)" />
    </div>

    <!-- This example requires Tailwind CSS v2.0+ -->
    <div class="pt-0 sm:pt-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-4xl mx-auto text-center">
          <h2 class="text-2xl font-bold text-brand-black sm:text-3xl">
            A Typical Churnkey Experience
          </h2>
        </div>
      </div>
      <div class="mt-10 pb-12 bg-white sm:pb-16">
        <div class="relative">
          <div class="absolute inset-0 h-1/2"></div>
          <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="max-w-6xl mx-auto">
              <dl class="rounded-lg bg-white sm:grid sm:grid-cols-3">
                <div class="flex flex-col p-6 text-center">
                  <dt class="order-2 mt-2 text-lg leading-6 font-medium text-gray-500">
                    Avg. Voluntary Churn Drop
                  </dt>
                  <dd class="order-1 text-4xl font-semibold text-brand-purple">
                    34%
                  </dd>
                </div>
                <div class="flex flex-col p-6 text-center">
                  <dt class="order-2 mt-2 text-lg leading-6 font-medium text-gray-500">
                    Time to Integrate
                  </dt>
                  <dd class="order-1 text-4xl font-semibold text-brand-purple">
                    25
                    <span class="hidden md:inline">minutes</span>
                    <span class="inline sm:hidden">mins</span>
                  </dd>
                </div>
                <div class="flex flex-col p-6 text-center">
                  <dt class="order-2 mt-2 text-lg leading-6 font-medium text-gray-500">
                    Avg. LTV Increase
                  </dt>
                  <dd class="order-1 text-4xl font-semibold text-brand-purple">
                    26%
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="container max-w-screen-xl text-center">
      <img class="my-4 inline" :src="require(`~/assets/images/brand/squiggle.svg`)" />
    </div>

    <!-- Testimonial -->
    <section>
      <Testimonial :image="require(`~/assets/images/people/oneup-headshot.png`)">
        Honestly, Churnkey is easily worth the cost for its cancellation feedback alone. We've been able to gain so much
        insight into why users want to cancel so we can add features or fix issues.

        <template v-slot:author>
          Davis Baer, <br />
          Co-founder of OneUp
        </template>
      </Testimonial>
    </section>

    <section class="pb-16">
      <call-to-action></call-to-action>
    </section>
  </div>
</template>

<script>
import CallToAction from '@/components/UI/CallToAction.vue';
import LogoDivider from '@/components/UI/LogoDivider.vue';
import Testimonial from '@/components/UI/Testimonial.vue';

const meta = {
  title: `Personalized cancel flows for a healthier subscription business | Churnkey`,
  description: `Churnkey handles the heavy lifting for your SaaS's offboarding experience. One line of code cuts churn in minutes thanks to dynamic deals, session recording, insights and more. Book a demo or try it free.`,
  image: 'https://churnkey.co/img/og-image.jpg',
};

export default {
  name: 'Home',
  components: {
    LogoDivider,
    CallToAction,
    Testimonial,
  },
  data() {
    return {
      email: '',
    };
  },
  methods: {
    scheduleCall() {
      // eslint-disable-next-line no-undef
      SavvyCal('open', { link: 'churnkey-team/demo', metadata: { page: window.location.pathname }, theme: 'os' });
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
        { hid: 'og:type', property: 'og:type', content: 'website' },
        { hid: 'og:url', property: 'og:url', content: `https://churnkey.co/` },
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
