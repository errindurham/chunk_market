<template>
  <div>
    <div class="relative">
      <!-- Hero -->
      <section class="relative pt-10">
        <div class="mx-auto max-w-screen-2xl w-full pt-0 pb-0 lg:pb-8 text-center lg:text-left lg:flex">
          <div class="xl:w-1/2 lg:w-3/5 xl:pl-16 px-8 md:px-12 xl:pt-12">
            <h1 class="text-md font-semibold text-brand-red">
              <nuxt-img
                loading="lazy"
                placeholder
                class="w-5 align-middle mr-2 -mt-1 inline"
                src="/images/samples/features/cancel-flows/sub-brand.svg"
              />
              Customer Signals and Engagement
            </h1>
            <h2 class="text-4xl md:text-5xl font-semibold text-brand-black my-5 leading-tight">
              How do your customers respond to retention and billing operations?  
            </h2>
            <h3 class="mt-4 pb-8 text-2xl font-medium text-brand-brown max-w-screen-lg mx-auto">
              Understand how individual customers respond to invoices, cancel flows, and payment recovery efforts with Customer Timelines. It's the essential link between your billing, feedback, and dunning systems.
            </h3>
            <div class="sm:flex sm:justify-center lg:justify-start">
              <div class="rounded-md shadow">
                <a
                  href="https://app.churnkey.co/register"
                  class="cursor-pointer w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-semibold rounded-md text-white bg-brand-blue hover:bg-brand-blue-700 md:py-4 md:text-lg md:px-10"
                >
                  Lower Your Churn
                  <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" /> </span>
                </a>
              </div>
              <div class="mt-3 rounded-md shadow sm:mt-0 sm:ml-3 pointer">
                <a
                href="/schedule-a-demo/"
                  class="cursor-pointer w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-semibold rounded-md text-indigo-600 bg-white hover:bg-gray-50 md:py-4 md:text-lg md:px-10"
                >
                  Talk With Us
                  <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs"/></span>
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
                    Uncover behavioral patterns
                  </div>
                  <div class="mt-2">
                    <span class="text-brand-green">
                      <font-awesome-icon :icon="['fas', 'check']" class="mr-2" />
                    </span>
                    Diagnose problems like chargebacks or low offer uptake
                  </div>
                  <div class="mt-2">
                    <span class="text-brand-green">
                      <font-awesome-icon :icon="['fas', 'check']" class="mr-2" />
                    </span>
                    Experience the positive effects of LTV extension
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="pl-0 lg:pl-4 xl:w-1/2 lg:w-2/5 sm:pl-6 xl:px-0 xl:m-0 lg:relative">
            <nuxt-img
              loading="lazy"
              placeholder
              class="hidden xl:inline xl:absolute xl:mt-12 xl:w-[48rem]"
              src="/images/samples/features/customer-timelines/timelines-hero.jpg"
              alt="Cancel Flow"
            />
            <nuxt-img
              loading="lazy"
              placeholder
              class="hidden xl:hidden lg:inline lg:absolute lg:w-[760px] lg:right-2 lg:top-0"
              src="/images/samples/features/customer-timelines/timelines-hero-lg.jpg"
              alt="Cancel Flow"
            />
            <nuxt-img
              loading="lazy"
              placeholder
              class="inline-block lg:hidden w-full mt-6 mx-auto"
              src="/images/samples/features/customer-timelines/timelines-hero.jpg"
              alt="Cancel Flow"
            />
          </div>
        </div>
      </section>
    </div>

    <!-- Testimonial -->
    <section class="">
      <Testimonial image="/images/people/tibo-headshot.jpg">
        Our products serve a ferocious crowd of creators who demand the best tools and cutting-edge technology. With Churnkey’s cancel flows and payment recoveries, we improved them greatly thanks to feedback received through the platform.

        <template v-slot:author>
          <a href="https://twitter.com/tibo_maker" target="blank" class="text-brand-blue">Tibo Louis-Lucas</a>
        </template>
        <template v-slot:title>
          CEO of <a href="https://tweethunter.io" target="blank" class="text-brand-blue">Tweet Hunter</a> &amp; <a href="https://taplio.com" target="blank" class="text-brand-blue">Taplio</a>
        </template>
      </Testimonial>
    </section>

    <!-- Preamble -->
    <div class="container max-w-screen-xl mt-8 mb-16 lg:px-36">
      <p class="md:text-4xl text-2xl font-semibold">
        "What's going on with [insert customer name]?" Every time you hear this question, it means there's a problem to solve.
        <span class="text-brand-purple">So there's the search</span>. Poring over logs, stitching together billing history, dusting off comms like Ellie in Jurassic Park. <span class="text-brand-red">But why should you have to be a customer archaeologist?</span> Churnkey Customer Timelines <span class="text-brand-green">tell the story for you</span>. 
      </p>
    </div>

    <!-- Transition -->
    <div class="container max-w-screen-xl mt-20 md:visible text-center">
      <p class="md:text-5xl text-3xl font-semibold text-center text-brand-black">
        When you need answers, use Customer Timelines to resolve questions and identify key usage patterns 👇
      </p>
    </div>

    <!--  Alternating TUI -->
    <template>
      <div class="relative bg-white py-16 overflow-hidden">
        <div class="mt-16">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-32 lg:max-w-none lg:mx-0 lg:px-0 lg:col-start-2">
              <div>
                <div class="uppercase tracking-widest text-sm font-bold text-brand-purple">
                  Quick Answers for Customer Success
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-bold text-brand-black">
                    Stop flying blind—your retention ops deserve more clarity 
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    With a detailed, visual view of your customer's journey, your Customer Success efforts can identify any potential issues that need attention. Easily see what actions customers are taking, when they're taking them, and how they're <a href="/feature/dunning">responding to payments</a> and <a href="/feature/cancel-flows">cancellations</a>.
                  </p>
                  <div class="mt-6">
                    <a
                      href="https://app.churnkey.co/register"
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
                <nuxt-img
                  loading="lazy"
                  placeholder
                  class="w-full lg:absolute lg:right-0 lg:h-full lg:w-auto lg:max-w-none"
                  src="/images/samples/features/customer-timelines/feature-1.svg"
                  alt="Boost Revenue Every Month"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="relative">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-16 lg:max-w-none lg:mx-0 lg:px-0 mt-16">
              <div>
                <div class="uppercase tracking-widest text-sm font-bold text-brand-purple">
                  Unlock Data that Wants to Be Free
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-bold text-brand-black">
                    Efficient, empathic teams start by being knowledgeable teams 
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    When your team uses Churnkey Customer Timelines, everything becomes simpler. Communications are tighter. Problems are resolved more quickly. Which means customers are happier, stay around longer, and provide more feedback. All because you're giving the the attention they deserve.
                  </p>
                  <div class="mt-6">
                    <a
                      href="https://app.churnkey.co/register"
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
                <nuxt-img
                  loading="lazy"
                  placeholder
                  class="w-full  lg:absolute lg:left-0 lg:h-full lg:w-auto lg:max-w-none"
                  src="/images/samples/features/cancel-flows/feature-2.svg"
                  alt="Benefit from Decades of Research"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="mt-16">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-32 lg:max-w-none lg:mx-0 lg:px-0 lg:col-start-2">
              <div>
                <div class="uppercase tracking-widest text-sm font-bold text-brand-purple">
                  Reveal Patterns As They Emerge
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-bold text-brand-black">
                    By laying every action out in plain sight, you might find something you missed 
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    Customer Timelines allow you to maintain a comprehensive understanding of your customer's behaviors, helping your team optimize your retention strategies. Spot problems before they become fire drills. Solve them before they become mysteries. 
                  </p>
                  <div class="mt-6">
                    <a
                      href="https://app.churnkey.co/register"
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
                <nuxt-img
                  loading="lazy"
                  placeholder
                  class="w-full lg:absolute lg:right-0 lg:h-full lg:w-auto lg:max-w-none"
                  src="/images/samples/features/customer-timelines/feature-2.svg"
                  alt="Personalization At Scale"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>

    <!-- Feature Matrix-->
    <div class="container max-w-screen-xl mt-20 mb-8 md:visible text-center">
      <p class="text-3xl md:text-4xl font-semibold mb-12">
        🧐 Curious? Here's every feature our platform offers...
      </p>
    </div>

    <div class="px-12 mx-auto max-w-screen-2xl container" :class="[showMoreFeatures ? '' : 'max-h-72 overflow-hidden']">
      <div v-if="!showMoreFeatures" class="absolute h-72 bg-gradient-to-b from-transparent to-white w-11/12 -ml-10"></div>
      <div class="grid lg:grid-cols-3 md:grid-cols-2 gap-4">
        <div>
          <ul class="mt-7">
            <h4 class="font-semibold mb-2">Personalized Cancel Flows</h4>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">Personalization for every customer</span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">Unlimited cancel flows</span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">Unlimited customer segments</span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">Custom attributes for advanced targeting</span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">A/B testing engine</span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">Build and rework with AI</span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">Subscription pauses</span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">
                Discounts, delays, plan changes, other offers
                </span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">
                Automatically extend free trials
              </span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">Anti-gamification measures</span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">Custom branding</span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">No-code editor</span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">Multi-language support</span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">Custom CSS support</span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">Unlimited team members</span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">Dynamic flow branching</span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">Block functionality for paused accounts
                </span>
            </li>
          </ul>
        </div>
        <div>
          <ul class="mt-7">
            <h4 class="font-semibold mb-2">Payment Recovery</h4>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">Personalized for every customer</span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">Unlimited recovery campaigns</span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">Unlimited customers</span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">Pre-written and optimized campaigns</span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">One-click payment processor setup</span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">Collect partial invoices</span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">Discount future payments</span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">No-code setup and editing</span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">Custom branding</span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">Hosted payment update flows</span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">Customer-facing billing history</span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">Customer-facing cancellation notifications</span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">Intelligent auto retries</span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown"
                >Block functionality for past-due accounts</span
              >
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">Multi-language support</span>
            </li>
          </ul>
        </div>
        <div>
          <ul class="mt-7">
            <h4 class="font-semibold mb-2">Powerful Metrics</h4>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown"
                >Track Boosted Revenue, key metrics over time
              </span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">Trended, benchmarked cancellation reasons</span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">Understand offer performance over time</span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown"
                >Insights AI for qualitative feedback analysis</span
              >
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown"
                >AI sources feedback for product improvement</span
              >
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">One-click payment processor setup</span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">Cancel flow journey breakdown</span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">Session recordings for every customer</span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">Activity feed of every flow session</span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">Real-time activity feed of customer status</span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">Recovery success over time</span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">Intelligent retry tracking</span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">Trial conversion tracking</span>
            </li>
          </ul>
        </div>
        <div>
          <ul class="mt-7">
            <h4 class="font-semibold mb-2">Getting Set Up</h4>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">Personalized setup call</span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">Cancel flows built for you</span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">Recovery campaigns created for you</span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">Testing sandbox</span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown"
                >Concierge migration from any other providers</span
              >
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">Responsive email and live chat support</span>
            </li>
          </ul>
        </div>
        <div class="inline-block md:hidden lg:inline-block"></div>
        <div>
          <ul class="mt-7">
            <h4 class="font-semibold mb-2">Integrations</h4>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown"
                >Support for Stripe, Paddle, Braintree, Chargebee, other integrations with key billing providers</span
              >
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium"><a class="text-brand-blue" href="https://marketplace.stripe.com/apps/churnkey" target="blank">Native Stripe App</a></span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">Robust real-time webhook infrastructure</span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">Slack app for real-time alerts</span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">Dynamic email reports</span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown"
                >Churnkey API for integration with any external apps such as Hubspot, Segment, Klaviyo, Salesforce,
                more</span
              >
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- show more / show less button -->
    <div class="flex justify-center max-w-screen-xl container" :class="[showMoreFeatures ? 'mt-12' : 'mt-4']">
      <button
        v-if="!showMoreFeatures"
        @click="showMoreFeatures = true"
        class="inline-flex items-center justify-center w-full px-4 py-2 border border-transparent text-sm font-semibold rounded-lg shadow-sm text-white bg-brand-green hover:bg-brand-green-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-green"
      >
        See all features...
      </button>
      <button
        v-if="showMoreFeatures"
        @click="showMoreFeatures = false"
        class="inline-flex items-center justify-center w-full px-4 py-2 border border-transparent text-sm font-semibold rounded-lg shadow-sm text-white bg-brand-green hover:bg-brand-green-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-green"
      >
        See less features...
      </button>
    </div>
    <!-- End Feature Matrix -->


    <div class="container max-w-screen-xl mt-24 mb-16 lg:px-36 text-center">
      <p class="text-3xl md:text-4xl font-semibold mb-12">
        We lower churn better than any product in the industry...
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
import Testimonial from '@/components/UI/Testimonial.vue';

const meta = {
  title: `Customer Timelines | Churnkey`,
  description: 'Understand how individual customers respond to invoices, cancel flows, and payment recovery efforts.',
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
      showMoreFeatures: false,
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
