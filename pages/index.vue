<template>
  <div>
    <!-- Hero -->
    <section
      class="relative md:-mb-16 lg:pt-10 bg-no-repeat bg-cover bg-center lg:bg-stretch"
      :style="{ backgroundImage: 'url(' + require('~/assets/images/brand/bg-flow.png') + ')' }"
    >
      <div class="mx-auto max-w-screen-2xl w-full pt-0 pb-0 md:pb-20 text-center lg:text-left lg:flex">
        <div class="lg:w-1/2 md: px-6 lg:pl-12">
          <!-- <img
            class="inline h-12"
            :src="require(`~/assets/images/brand/badge-stripe-verified.svg`)"
            alt="Churnkey is a stripe verified partner"
          /> -->
          <div
            class="rounded-xl sm:rounded-full align-middle px-5 py-4 sm:inline-flex inline-block bg-transparent bg-brand-green font-semibold mb-4"
          >
            <div
              class="rounded-full align-middle px-2 py-1 sm:inline-flex inline-block rounded-md bg-white text-brand-brown text-sm font-semibold">
              🚀
            </div>
            <div class="rounded-full pl-3 py-1 sm:inline-flex inline-block font-semibold">
              <nuxt-link to="/blog/launch-insight-ai-for-customer-feedback-analysis" class="text-white">
                Modern dunning for modern companies
                <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs"/></span>
              </nuxt-link>
            </div>
          </div>
          <h1 class="text-4xl md:text-5xl font-semibold text-brand-black my-5 leading-tight">
            <!-- In 30 minutes, you could grow lifetime ARR by 30%. -->
            You focus on product and growth. We'll handle retention for you.
          </h1>
          <h2 class="mt-4 pb-8 text-2xl font-medium text-brand-brown max-w-screen-lg mx-auto">
            Use Churnkey to supercharge every part of customer retention and optimize your company’s growth: personalized cancel flows that keep subscribers, recovering failed payments, and informing customer-driven product development.            
          </h2>
          <div>
              <a href="https://app.churnkey.co/register">
                <ck-button size="lg" class="w-64 mb-4 px-16 mr-0 sm:mr-4 justify-center">
                  <span class="text-lg font-semibold">
                    Start Now
                    <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs"/></span>
                  </span>
                </ck-button>
              </a>
              <a @click="scheduleCall" class="sm:mb-10">
                <ck-button
                  size="lg"
                  bg="bg-white"
                  color="w-64 text-brand-blue"
                  class="text-center text-lg justify-center mb-4 px-16"
                >
                  <span class="text-lg">
                    Talk to Us
                  </span>
                  <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs"/></span>
                </ck-button>
              </a>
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
                  Recover up to 64% of failed payments
                </div>
                <div class="mt-2">
                  <span class="text-brand-green">
                    <font-awesome-icon :icon="['fas', 'check']" class="mr-2" />
                  </span>
                  Uncover product ideas at scale without data scientists
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="lg:w-1/2">
          <img
            class="w-full hidden sm:inline-block "
            :src="require(`~/assets/images/samples/dashboard-hero-large.svg`)"
            alt="Preview of Churnkey dashboard"
          />
        </div>
      </div>
    </section>

    <!-- Logocloud -->
    <div class="container max-w-screen-xl mt-6 md:mt-20 md:visible sm:invisible text-center">
      <p class="text-2xl md:text-2xl text-brand-black font-bold uppercase tracking-widest">
        Automating retention for these <span class="text-brand-green">customer-obsessed teams</span>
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
              <img class="h-8" :src="require(`~/assets/images/logocloud/simplepoll.svg`)" alt="Simple Poll" />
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

    <!-- Problem -->
    <section>
      <div class="container max-w-screen-xl mt-24 mb-10 lg:px-40">
        <p class="md:text-4xl text-2xl font-semibold text-brand-black">
          You know churn is a problem — especially in <i>this</i> economy — but where do you even start?
          <span class="text-brand-purple">Juggling product releases and growth is hard enough.</span> And then there’s
          retention, which requires so many different disciplines to improve, it’s left as a nebulous priority with
          <span class="text-brand-red">no clear owner</span>.
        </p>
      </div>
    </section>

    <!-- Solution -->
    <section>
      <div class="container max-w-screen-xl mt-18 mb-18 lg:px-40">
        <p class="md:text-4xl text-2xl font-semibold text-brand-black">
          But if improving retention, reducing churn, and making customers happier was handled for you,
          <span class="text-brand-blue"
            >you’d boost your company’s profitability, keep customers around longer, and demystify the reasons why
            people leave your product</span
          >. On average, <span class="text-brand-green">our customers extend LTV by over 26%</span>. So if you want to
          run a healthier subscription business, let’s begin. We're already protecting over $240 million in ARR.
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

      <!-- Transition -->
      <div class="container max-w-screen-xl my-20 md:visible text-center">
        <h2 class="md:text-5xl text-3xl font-semibold text-center text-brand-black">
          We’re everything your <span class="text-brand-green">customer-obsessed team</span> needs to improve retention, automatically.
        </h2>
      </div>

      <!-- Personalized Cancel Flows -->
      <div class="container max-w-screen-xl mt-12 mb-16 lg:px-36">
        <p class="text-2xl font-semibold  md: text-brand-red">
          Reduce Voluntary Churn
        </p>

        <h3 class="md:text-4xl text-2xl font-semibold  md:">
          Our personalized cancel flows make your subscription business healthier.
        </h3>

        <a href="/feature/cancel-flows">
          <img class="w-full my-4" :src="require(`~/assets/images/samples/feature-hero-cancelflows.svg`)" />
        </a>

        <p class="text-xl md:text-2xl text-brand-brown font-medium leading-relaxed">
          Get the best cancel flow in the business and reduce cancellations up to 42%. Because your cancel button is a
          blunt instrument just waiting to become a growth lever. Make customers happier, drive more revenue, spend more
          time doing what you do best.
          <nuxt-link to="/feature/cancel-flows" class="text-brand-blue">
            Learn More
            <font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
          </nuxt-link>
        </p>
      </div>

      <logo-divider />

      <!-- Dunning -->
      <div class="container max-w-screen-xl mt-12 mb-16 lg:px-36">
        <p class="text-2xl font-semibold   text-brand-red">
          Recover Failed Payments
        </p>

        <h3 class="md:text-4xl text-2xl font-semibold  md:">
          Dunning so good, it needs to be free.
        </h3>

        <a href="/feature/dunning">
          <img class="w-full my-4" :src="require(`~/assets/images/samples/feature-hero-dunning.png`)" />
        </a>

        <p class="text-xl md:text-2xl text-brand-brown font-medium leading-relaxed">
          Losing customers to failed payments is antiquated. Come to think of it, so are all of the major dunning
          players. That’s why subscription businesses under $25K MRR get our failed payment recovery product for free.
          It’s optimized by AI models and ready to go in minutes.
          <nuxt-link to="/feature/dunning" class="text-brand-blue">
            Learn More
            <font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
          </nuxt-link>
        </p>
      </div>

      <logo-divider />

      <!-- Insight AI -->
      <div class="container max-w-screen-xl mt-12 mb-16 lg:px-36">
        <p class="text-2xl font-semibold text-brand-red">
          AI-Driven Feedback Analysis
        </p>

        <h3 class="md:text-4xl text-2xl font-semibold  md:">
          Automated customer feedback analysis will give you endless new product ideas and supercharge your customer-driven product development.
        </h3>

        <a href="/feature/customer-insights-ai">
          <img class="w-full my-4" :src="require(`~/assets/images/samples/feature-hero-insightsai.png`)" />
        </a>

        <p class="text-xl md:text-2xl text-brand-brown font-medium leading-relaxed">
          You know the only way to improve your business is to listen to customers, but it’s nearly impossible to do it
          at scale without a dedicated team. Then there are customer interviews, which everyone dreads. But with our AI engine, we analyze customer feedback for you and automatically
          categorize it so you can act on it.
          <nuxt-link to="/feature/customer-insights-ai" class="text-brand-blue">
            Learn More
            <font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
          </nuxt-link>
        </p>
      </div>

      <logo-divider />

      <!-- White Glove -->
      <div class="container max-w-screen-xl mt-12 mb-16 lg:px-36">
        <p class="text-2xl font-semibold   text-brand-red">
          Done For You
        </p>

        <p class="md:text-4xl text-2xl font-semibold  md:">
          You're busy. We're churn experts. You've got other priorities. We do all the work for you.
        </p>

        <a href="/feature/managed-accounts">
          <img class="w-full my-4" :src="require(`~/assets/images/samples/feature-hero-white-glove.svg`)" />
        </a>

        <p class="text-xl md:text-2xl text-brand-brown font-medium leading-relaxed">
          We'll handle everything retention for you so you can focus on what you do best: product, growth, and
          customers. Think of Churnkey as your "set it and forget it" magic churn reducer.
          <nuxt-link to="/feature/managed-accounts" class="text-brand-blue">
            Learn More
            <font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
          </nuxt-link>
        </p>
      </div>

      <logo-divider />

      <!-- Segmentation -->
      <div class="container max-w-screen-xl mt-12 mb-16 lg:px-36">
        <p class="text-2xl font-semibold  md: text-brand-red">
          At-Scale Personalized Everything
        </p>

        <h3 class="md:text-4xl text-2xl font-semibold  md:">
          Target specific customers and serve up unique offers for each of them.
        </h3>

        <a href="feature/customer-segmentation">
          <img class="w-full my-4" :src="require(`~/assets/images/samples/feature-hero-segments.svg`)" />
        </a>

        <p class="text-xl md:text-2xl text-brand-brown font-medium leading-relaxed">
          French customers, free-trial customers; free-loading customers - your customer base has a ton of different faces. Churnkey is aware of the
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
        <p class="text-2xl font-semibold  text-brand-red">
          Deals That Appeal
        </p>

        <h3 class="md:text-4xl text-2xl font-semibold font-semibold">
          Even customers that love your product sometimes need a pause.
        </h3>

        <a href="feature/dynamic-offers">
          <img class="w-full my-4" :src="require(`~/assets/images/samples/feature-hero-offers.svg`)" />
        </a>

        <p class="text-xl md:text-2xl text-brand-brown font-medium leading-relaxed">
          Understanding the situational realities of your customer base — and empathizing with them — engenders loyalty and makes everyone happier. Think: right customer, right message, right time.
          <span class="text-brand-black">Dynamically trigger</span>
          deals and interventions based on variables like lifetime value, subscription tier, duration, and much more.
          <nuxt-link to="/feature/dynamic-offers" class="text-brand-blue">
            Learn More
            <font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
          </nuxt-link>
        </p>
      </div>

      <logo-divider />

      <!-- Metrics-->
      <div class="container max-w-screen-xl mt-12 mb-16 lg:px-36">
        <p class="text-2xl font-semibold text-brand-red">
          Powerful Metrics
        </p>

        <h3 class="md:text-4xl text-2xl font-semibold  md:">
          Metrics that don’t require a data scientist to be useful (while making you look good).
        </h3>

        <a href="feature/cancellation-insights">
          <img class="w-full my-4" :src="require(`~/assets/images/samples/feature-hero-metrics.png`)" />
        </a>

        <p class="text-xl md:text-2xl text-brand-brown font-medium">
          You don’t have time to parse overloaded charts and confusing terminology. Churnkey’s best-in-class analytics
          speak plainly, helping you and your team understand revenue increases, offer uptake, recovery rates, and more.
          <nuxt-link to="/feature/cancellation-insights" class="text-brand-blue">
            Learn More
            <font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
          </nuxt-link>
        </p>
      </div>

      <logo-divider />

      <!-- Session Recordings -->
      <div class="container max-w-screen-xl mt-12 mb-16 lg:px-36">
        <p class="text-2xl font-semibold text-brand-red">
          Session Recordings
        </p>

        <h3 class="md:text-4xl text-2xl font-semibold">
          Watch which offers work, and which ones need work.
        </h3>

        <video controls class="rounded-3xl my-4">
          <source src="~/assets/images/samples/features/session-recording.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        <p class="text-xl md:text-2xl text-brand-brown font-medium leading-relaxed">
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

      <!-- Real-Time Alerts -->
      <div class="container max-w-screen-xl mt-12 mb-16 lg:px-36">
        <p class="text-2xl font-semibold  md: text-brand-red">
          Real-Time Alerts
        </p>

        <h3 class="md:text-4xl text-2xl font-semibold  md:">
          Keep your finger on the pulse of your customer base with Slack alerts, email notifications and weekly reports.
        </h3>

        <img class="w-full my-4" :src="require(`~/assets/images/samples/feature-hero-alerts.svg`)" />

        <p class="text-xl md:text-2xl text-brand-brown font-medium leading-relaxed">
          Worried about a longtime customer’s happiness? Launch a new pricing plan and want to see who’s thinking about
          leaving? Get real-time alerts for every
          <span class="text-brand-black">cancellation attempt, every offer taken, every pause.</span>
        </p>
      </div>

      <logo-divider />

      <!-- No Code Required -->
      <div class="container max-w-screen-xl mt-12 mb-16 lg:px-36">
        <p class="text-2xl font-semibold  md: text-brand-red">
          Easy Optimization
        </p>

        <h3 class="md:text-4xl text-2xl font-semibold  md:">
          Create new offers, polish your copy, tweak branding. All instantaneously with our best-in-class flow builders.
        </h3>

        <a href="feature/no-code-editor">
          <img class="w-full my-4" :src="require(`~/assets/images/samples/feature-hero-no-code.svg`)" />
        </a>

        <p class="text-xl md:text-2xl text-brand-brown font-medium leading-relaxed">
          Connect your payment processor, copy and paste Churnkey's code snippet, and that's it. No more engineering
          help required.
          <span class="text-brand-black">Build and modify every piece of your retention experience</span>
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
            A Baseline Churnkey Experience
          </h2>
        </div>
      </div>
      <div class="mt-10 pb-12 bg-white sm:pb-16">
        <div class="relative">
          <div class="absolute inset-0 h-1/2"></div>
          <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="max-w-6xl mx-auto">
              <dl class="rounded-lg bg-white sm:grid sm:grid-cols-4">
                <div class="flex flex-col p-6 text-center">
                  <dt class="order-2 mt-2 text-lg leading-6 font-medium text-gray-500">
                    Voluntary Churn Drop
                  </dt>
                  <dd class="order-1 text-4xl font-semibold text-brand-purple">
                    24%
                  </dd>
                </div>
                <div class="flex flex-col p-6 text-center">
                  <dt class="order-2 mt-2 text-lg leading-6 font-medium text-gray-500">
                    Time to Integrate
                  </dt>
                  <dd class="order-1 text-4xl font-semibold text-brand-purple">
                    35
                    <span class="hidden md:inline">minutes</span>
                    <span class="inline sm:hidden">mins</span>
                  </dd>
                </div>
                <div class="flex flex-col p-6 text-center">
                  <dt class="order-2 mt-2 text-lg leading-6 font-medium text-gray-500">
                    Avg. LTV Increase
                  </dt>
                  <dd class="order-1 text-4xl font-semibold text-brand-purple">
                    14%
                  </dd>
                </div>
                <div class="flex flex-col p-6 text-center">
                  <dt class="order-2 mt-2 text-lg leading-6 font-medium text-gray-500">
                    Reactivation After Pause
                  </dt>
                  <dd class="order-1 text-4xl font-semibold text-brand-purple">
                    65%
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
  title: `Personalized retention automation for a healthier subscription business | Churnkey`,
  description: `Churnkey handles all of your subscription business' retention efforts. Cut churn in minutes thanks to personalized cancel flows, modern dunning, and AI-powered customer feedback analysis. Book a demo or try it free.`,
  image: 'https://churnkey.co/img/og-image-22.jpg',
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
