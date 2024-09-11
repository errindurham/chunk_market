<template>
  <div>
    <!-- Hero -->
    <section
      class="relative bg-no-repeat bg-cover bg-[#2441AB] pt-20 pb-10 lg:pb-20 px-4 lg:px-0"
      :style="{ backgroundImage: 'url(' + require('~/assets/images/brand/hero-bg-blue.png') + ')' }"
    >
      <div class="grid grid-cols-1 lg:grid-cols-[auto,1fr,auto] items-center gap-10">
        <div class="hidden lg:block"><img src="~/assets//images/reports/hero-pain-points-left.svg" /></div>
        <div>
          <div class="max-w-2xl text-center mx-auto">
            <h3 class="text-brand-yellow font-semibold uppercase tracking-widest text-sm">
              Free Metrics from Churnkey
            </h3>

            <h1 class="text-3xl md:text-5xl font-semibold text-white my-5 leading-tight">
              What is churn
              <!-- 
              <div class="relative inline-block">
                <span class="relative z-10">make sense</span>
                <span class="absolute top-1 bottom-0 -inset-x-2 bg-[#3FA4DB]/20 -rotate-1 z-0 rounded-md"></span>
              </div>
              of your
              -->
              <div class="relative inline-block">
                <span class="relative z-10 p-2">costing your business?</span>
                <span class="absolute top-1 bottom-0 -inset-x-1 bg-[#3FA4DB]/20 -rotate-1 z-0 rounded-md"></span>
              </div>
            </h1>
            <p class="mt-4 pb-8 text-lg md:text-2xl font-medium text-brand-gray-blue max-w-screen-lg mx-auto">
              Get a free, visual analysis of your churn metrics and understand how your retention compares to other companies.
            </p>
            <div>
              <a href="https://app.churnkey.co/register?q=audit">
                <ck-button size="lg" class="bg-brand-yellow text-black">
                  <span class="text-center text-xl font-semibold whitespace-nowrap cursor-pointer">
                    Get Free Metrics
                    <span class="animate-arrow">
                      <font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
                    </span>
                  </span>
                </ck-button>
              </a>
              <div>
                <div
                  class="text-brand-light-blue my-10 text-md text-left inline-flex mx-auto xl:space-x-8 flex-col xl:flex-row space-y-3 xl:space-y-0"
                >
                  <div>
                    <font-awesome-icon :icon="['fas', 'check']" class="mr-2 text-[#3FA4DB]" />
                    Import historical billing data
                  </div>
                  <div>
                    <font-awesome-icon :icon="['fas', 'check']" class="mr-2 text-[#3FA4DB]" />
                    Connect for free
                  </div>
                  <div>
                    <font-awesome-icon :icon="['fas', 'check']" class="mr-2 text-[#3FA4DB]" />
                    SOC-2 secured
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="hidden lg:block"><img src="~/assets//images/reports/hero-pain-points-right.svg" /></div>
      </div>
    </section>

    <!-- Main content -->
    <section class="py-10 sm:py-20">
      <div class="relative overflow-hidden">
        <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
          <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-16 lg:max-w-none lg:mx-0 lg:px-0 mt-16">
            <div>
              <p class="text-sm tracking-widest font-semibold text-brand-yellow uppercase">
                Start Here
              </p>
              <div class="mt-2">
                <h2 class="text-3xl leading-tight font-semibold text-brand-black">
                  Sign up and connect your payment provider to visualize your churn metrics.
                </h2>
                <p class="mt-4 text-lg text-brand-brown">
                  Connecting your payment provider will give us read-only snapshot of your churn data to
                  analyze. We'll use this to build your custom report and help you predict how much you could boost your
                  company revenue.
                </p>
                <div>
                  <p class="text-sm font-semibold uppercase  tracking-widest mt-8">Supported Providers</p>
                  <ul class="flex items-center space-x-10 mt-4">
                    <li>
                      <img src="~/assets/images/logos/logo-small-stripe.svg" alt="Stripe" />
                    </li>
                    <li>
                      <img src="~/assets/images/logos/logo-small-chargebee.svg" alt="Chargebee" />
                    </li>
                    <li>
                      <img src="~/assets/images/logos/logo-small-paddle.svg" alt="Paddle" />
                    </li>
                  </ul>
                </div>
                <div class="mt-6">
                  <a
                    href="https://app.churnkey.co/register?q=audit"
                    class="inline-flex cursor-pointer px-4 py-2 border border-transparent text-base font-semibold rounded-md shadow-sm text-white bg-brand-blue hover:bg-brand-blue-700 w-full justify-center sm:w-auto"
                  >
                    Get Free Metrics
                    <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs"/></span>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div class="mt-12 sm:mt-16 lg:mt-0">
            <div class="pl-4 -mr-20 sm:pl-6 md:-mr-16 lg:px-0 lg:m-0 lg:relative lg:h-full">
              <img
                class="w-full lg:absolute lg:left-0 lg:h-full lg:w-auto lg:max-w-none"
                src="~/assets/images/reports/churn-analysis-start.png"
                alt="Personalized Cancel Flows"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="py-10 sm:py-20">
      <div class="relative overflow-hidden">
        <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
          <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-16 lg:max-w-none lg:mx-0 lg:px-0 mt-16">
            <div>
              <p class="text-sm tracking-widest font-semibold text-brand-green uppercase">
                Peek Inside
              </p>
              <div class="mt-2">
                <h2 class="text-3xl leading-tight font-semibold text-brand-black">
                  Check out what's inside your free churn metrics analysis.
                </h2>
                <ul class="mt-4 text-lg text-brand-brown space-y-3">
                  <li>
                    <font-awesome-icon :icon="['fas', 'check']" class="mr-2 text-brand-green" /> Gross and new churn rates
                    by date.
                  </li>
                  <li>
                    <font-awesome-icon :icon="['fas', 'check']" class="mr-2 text-brand-green" /> Involuntary and voluntary churn rates.
                  </li>
                  <li>
                    <font-awesome-icon :icon="['fas', 'check']" class="mr-2 text-brand-green" /> Revenue vs logo churn.
                  </li>
                  <li>
                    <font-awesome-icon :icon="['fas', 'check']" class="mr-2 text-brand-green" /> Churn cohort analysis.
                  </li>
                  <li>
                    <font-awesome-icon :icon="['fas', 'check']" class="mr-2 text-brand-green" /> New vs. old churn.
                  </li>
                </ul>
                <div class="mt-6">
                  <a
                    href="https://app.churnkey.co/register?q=audit"
                    class="inline-flex cursor-pointer px-4 py-2 border border-transparent text-base font-semibold rounded-md shadow-sm text-white bg-brand-blue hover:bg-brand-blue-700 w-full justify-center sm:w-auto"
                  >
                    Get Started Free
                    <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs"/></span>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div class="mt-12 sm:mt-16 lg:mt-0">
            <div class="pl-4 -mr-20 sm:pl-6 md:-mr-16 lg:px-0 lg:m-0 lg:relative lg:h-full">
              <img
                class="w-full lg:absolute lg:left-0 lg:h-full lg:w-auto lg:max-w-none"
                src="~/assets/images/reports/churn-analysis-report-overview.png"
                alt="Personalized Cancel Flows"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="py-10 sm:py-20">
      <div class="relative overflow-hidden">
        <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
          <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-16 lg:max-w-none lg:mx-0 lg:px-0 mt-16">
            <div>
              <p class="text-sm tracking-widest font-semibold text-brand-blue uppercase">
                Packed with Insights
              </p>
              <div class="mt-2">
                <h2 class="text-3xl leading-tight font-semibold text-brand-black">
                  Report back with churn insights that can drive growth.
                </h2>
                <div class="divide-y divide-gray-200 mt-5">
                  <div class="py-5">
                    <p class="text-2xl text-brand-black font-semibold">
                      <span class="text-brand-blue">
                        01.
                      </span>
                      Now
                    </p>
                    <p class="mt-4 text-lg text-brand-brown">
                      Where does your retention stand over the last 30 days? Reveal your churn rate, gross monthly
                      churn revenue, and net monthly churn.
                    </p>
                  </div>
                  <div class="py-5">
                    <p class="text-2xl text-brand-black font-semibold">
                      <span class="text-brand-blue">
                        02.
                      </span>
                      Trends
                    </p>
                    <p class="mt-4 text-lg text-brand-brown">
                      Understand how both your revenue and logo churn have been trending over the past months and quarters. Identify whether you are losing lots of small customers&mdash;or a few large ones. 
                    </p>
                  </div>
                  <div class="pt-5">
                    <p class="text-2xl text-brand-black font-semibold">
                      <span class="text-brand-blue">
                        03.
                      </span>
                      Future
                    </p>
                    <p class="mt-4 text-lg text-brand-brown">
                      Leverage an in-depth churn cohort analysis report to understand how subscription retention trends change over the first 12 months months once they are created.
                    </p>
                  </div>
                </div>
                <div class="mt-6">
                  <a
                    href="https://app.churnkey.co/register?q=audit"
                    class="inline-flex cursor-pointer px-4 py-2 border border-transparent text-base font-semibold rounded-md shadow-sm text-white bg-brand-blue hover:bg-brand-blue-700 w-full justify-center sm:w-auto"
                  >
                    Get Started Free
                    <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs"/></span>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div class="mt-12 sm:mt-16 lg:mt-0">
            <div class="pl-4 -mr-20 sm:pl-6 md:-mr-16 lg:px-0 lg:m-0 lg:relative lg:h-full">
              <img
                class="w-full lg:absolute lg:left-0 lg:h-full lg:w-auto lg:max-w-none"
                src="~/assets/images/reports/churn-analysis-report-details.png"
                alt="Personalized Cancel Flows"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="py-16 px-0 sm:px-5">
      <div class="bg-white">
        <div class="max-w-7xl mx-auto bg-brand-blue px-5 py-14 sm:rounded-2xl">
          <div class="max-w-screen-lg mx-auto text-center">
            <img class="mx-auto" src="~/static/images/brand/cta-flair-on-dark.svg" alt="" />
            <h2 class="text-4xl md:text-5xl font-semibold text-white my-5 leading-none mt-10">
              Let us reveal your churn metrics and help you improve retention.
            </h2>
            <p class="mt-4 pb-8 text-lg md:text-xl leading-snug font-medium text-brand-gray-blue">
              We'll take you on a quick, friendly, no-pressure walkthrough of what we do. And you'll see why so many
              companies are graduating to Churnkey's churn management software to boost revenue, recover failed
              payments, make customers happier.
            </p>
            <div class="flex justify-center mt-10 flex-col sm:flex-row">
              <a href="https://app.churnkey.co/register?q=audit">
                <ck-button
                  size="lg"
                  class="bg-brand-yellow text-black border-2 border-brand-yellow w-full justify-center"
                >
                  <span class="px-4 md:px-16 xl:px-4 text-center text-xl font-semibold whitespace-nowrap">
                    Get Started Free
                    <span class="animate-arrow">
                      <font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
                    </span>
                  </span>
                </ck-button>
              </a>
              <a href="/schedule-a-demo/" class="ml-0 sm:ml-10 mt-5 sm:mt-0">
                <ck-button
                  size="lg"
                  class="bg-brand-blue text-blue-200 shadow-sm border-2 border-blue-300 hover:text-white hover:border-white w-full justify-center"
                >
                  <span class="px-4 md:px-16 xl:px-4 text-center text-xl font-semibold whitespace-nowrap">
                    Get a Demo
                  </span>
                </ck-button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
const meta = {
  title: `Free SaaS Churn Audit | Churnkey`,
  description: `A team of experienced SaaS operators will audit your SaaS churn and identify ways to improve it. All for free and within 24 hours.`,
  image: 'https://churnkey.co/img/og-img-2024.jpg',
};

export default {
  name: 'Home',
  components: {},
  data() {
    return {
      email: '',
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
