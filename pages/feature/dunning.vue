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
              Failed Payment Recovery
            </h1>
            <h2 class="text-4xl md:text-5xl font-semibold text-brand-black my-5 leading-tight">
              Are you losing revenue because of credit card payment failures?
            </h2>
            <h3 class="mt-4 pb-8 text-2xl font-medium text-brand-brown max-w-screen-lg mx-auto">
              Get paid before it's too late, without having to become a payment recovery expert. Optimized by ML models,
              ready to go in minutes.
            </h3>
            <div class="sm:flex sm:justify-center lg:justify-start">
              <div class="rounded-md shadow">
                <a
                  href="/pricing/?for=dunning"
                  class="cursor-pointer w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-semibold rounded-md text-white bg-brand-blue hover:bg-brand-blue-700 md:py-4 md:text-lg md:px-10"
                >
                  Recover Payments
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
                    Recover up to 89% of failed payments
                  </div>
                  <div class="mt-2">
                    <span class="text-brand-green">
                      <font-awesome-icon :icon="['fas', 'check']" class="mr-2" />
                    </span>
                    See immediate ROI on day one
                  </div>
                  <div class="mt-2">
                    <span class="text-brand-green">
                      <font-awesome-icon :icon="['fas', 'check']" class="mr-2" />
                    </span>
                    Always fixed fees, never a take rate
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="pl-0 lg:pl-4 xl:w-1/2 lg:w-2/5 xl:px-0 xl:m-0 lg:relative">
            <nuxt-img
              class="hidden xl:inline xl:absolute xl:top-10 xl:w-[48rem]"
              src="/images/samples/features/failed-payments/dunning-hero-v2-med.svg"
              alt="Cancel Flow"
            />
            <nuxt-img
              loading="lazy"
              placeholder
              class="hidden xl:hidden lg:inline lg:absolute lg:w-[760px] lg:right-2 lg:top-0"
              src="/images/samples/features/failed-payments/dunning-hero-v2-sm.svg"
              alt="Cancel Flow"
            />
            <nuxt-img
              loading="lazy"
              placeholder
              class="inline-block lg:hidden w-full mx-auto px-10"
              src="/images/samples/features/failed-payments/dunning-hero-v2.svg"
              alt="Cancel Flow"
            />
          </div>
        </div>
      </section>
    </div>

    <!-- Testimonial -->
    <section class="">
      <Testimonial image="/images/people/grant-headshot.png">
        No founder wants to think about failed payments or has the time to deal with them. Churnkey stepped up and did
        it for us — setting us up quickly and optimizing everything — so we could focus on what we love to do: ship fast
        and grow faster.

        <template v-slot:author>
          Grant Cooper
        </template>
        <template v-slot:title>
          Co-founder of Cometly
        </template>
      </Testimonial>
    </section>

    <!-- Problem -->
    <main class="lg:relative bg-[#FCF7F3] max-w-6xl mx-auto py-20 xl:rounded-3xl lg:mt-12 mb-12 mt-16">

      <section>
        <div class="container max-w-screen-xl mb-10 lg:px-20">
          <nuxt-img placeholder class="mb-10 w-16 inline-block -mt-36" src="/images/samples/logo-badge.svg" alt="No Churn" />
          <h2 class="text-3xl md:text-4xl font-semibold text-brand-black mb-6">
            Your <span class="text-brand-green">customer-obsessed team</span> can spin up our modern payment recovery system
          in minutes.
          </h2>
          <p class="text-xl md:text-3xl font-medium text-brand-brown">
            When you lose revenue from people who actively <i>want</i> to pay you,
          <span class="text-brand-black font-semibold">your business shrinks along with your reputation</span>. But it's not a problem you
          created. Banks, credit card companies, and their opaque policies are causing
          <span class="text-brand-black font-semibold">up to 40% of your churn</span>.
          </p>
        </div>
      </section>

      <!-- Solution -->
      <section>
        <div class="container max-w-screen-xl mt-18 lg:px-20">
          <p class="text-xl md:text-3xl font-medium text-brand-brown">
            So what do you do? You're not going to become a payment recovery expert. And why should you?
            <span class="font-semibold text-brand-black">
            Leave it to us</span>. Our modern payment recovery platform&mdash;leveraging machine
          learning and our churn expertise&mdash;keeps your customer accounts in good standing.
          </p>
        </div>
      </section>
    </main>

    <!-- Images Section -->
    <div class="mt-16">
      <div class="-my-4 flex justify-center gap-5 overflow-hidden py-4 sm:gap-8">
        <!-- 
        <div class="relative aspect-[9/10] w-44 flex-none overflow-hidden rounded-xl bg-zinc-100 dark:bg-zinc-800 sm:w-72 sm:rounded-2xl rotate-2">
          <img class="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        </div>
        -->
        <div class="relative w-96 flex-none -rotate-6">
          <img 
          src="/images/samples/features/failed-payments/showcase-dunning-segmentation.jpg"
          class="w-[440px]" 
          loading="lazy" 
          />        
        </div>
        <div class="relative flex-none rotate-2">
          <img 
          src="/images/samples/features/failed-payments/showcase-payment-wall.svg"
          class="w-[440px]" 
          loading="lazy" 
          />
        </div>
        <div class="relative flex-none -rotate-2">
          <img 
          src="/images/samples/features/failed-payments/showcase-metrics.jpg"
          class="w-[440px]" 
          loading="lazy" 
          />      
        </div>
        <!-- 
        <div class="relative aspect-[9/10] w-44 flex-none overflow-hidden rounded-xl bg-zinc-100 dark:bg-zinc-800 sm:w-72 sm:rounded-2xl -rotate-2">
          <img class="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        </div>
        -->
      </div>
    </div>


    <!--  Alternating TUI -->
    <template>
      <div class="relative bg-white pt-16 overflow-hidden">
        <div class="relative">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-16 lg:max-w-none lg:mx-0 lg:px-0">
              <div>
                <div class="uppercase tracking-widest text-sm font-bold text-brand-purple">
                  Industry-Leading Personalization
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-bold text-brand-black">
                    Speak to your customers on an individual basis, at scale
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    Every one of your customers is unique: they speak different languages, live in different time zones,
                    subscribe to different plans, and use different payment methods. In an industry first, Churnkey makes it easy to segment payment recovery campaigns&mdash;so every message is personal, relevant, and timely.
                  </p>
                  <div class="mt-6">
                    <a
                      href="/pricing/?for=dunning"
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
                  src="/images/samples/features/failed-payments/benefit-personalized.png"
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
                <div class="uppercase tracking-widest text-sm font-bold text-brand-purple">
                  Behind-the-Scenes Payment Retries
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-bold text-brand-black">
                    The most elite payment retries in the industry
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    Using our proprietary algorithm, Churnkey resolves your customer's payment failure automatically and ensures future payments will clear. All this without needleess cancellations and wasted effort for your
                    customer-facing teams.
                  </p>
                  <div class="mt-6">
                    <a
                      href="/pricing/?for=dunning"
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
                  src="/images/samples/features/failed-payments/retries.svg"
                  alt="Resolve payment failures"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="relative">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24 pt-16">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-16 lg:max-w-none lg:mx-0 lg:px-0">
              <div>
                <div class="uppercase tracking-widest text-sm font-bold text-brand-purple">
                  White-labeled Experiences
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-bold text-brand-black">
                    Comms, payment forms, and more: all done on your domain, under your brand
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    Nobody should open messages from strange companies or input payment information into strange forms.
                    Churnkey increases trust and recovery rates by operating under your domain, with your branding, as a verified third party.
                  </p>
                  <div class="mt-6">
                    <a
                      href="/pricing/?for=dunning"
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
                  class="w-full lg:absolute lg:left-0 lg:h-full lg:w-auto lg:max-w-none"
                  src="/images/samples/features/failed-payments/customization.png"
                  alt="Deepen Customer Trust"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="mt-24">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-32 lg:max-w-none lg:mx-0 lg:px-0 lg:col-start-2">
              <div>
                <div class="uppercase tracking-widest text-sm font-bold text-brand-purple">
                  Dunning Offers
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-bold text-brand-black">
                    Leverage proactive incentives to increase payment recovery rates
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    Sometimes customers will quietly let their cards expire on purpose. Why? Because it's a hassle. But it doesn't have to be that way. Use our innovative <a href="https://churnkey.co/blog/dunning-offers-payment-recovery/">Dunning Offers</a> to make it more compelling for your customers to update their cards.
                  </p>
                  <div class="mt-6">
                    <a
                      href="/pricing/?for=dunning"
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
                  src="/images/samples/features/failed-payments/dunning-offers.png"
                  alt="Churnkey's Dunning Offers"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="relative">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24 pt-16">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-16 lg:max-w-none lg:mx-0 lg:px-0">
              <div>
                <div class="uppercase tracking-widest text-sm font-bold text-brand-purple">
                  Failed Payment Wall
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-bold text-brand-black">
                    Remind customers to update their cards in-app with Failed Payment Wall
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    Dynamically block feature access while asking your customers to update their payment details directly inline. Prevent unpaid usage and increase payment recoveries by 4% to 12% with Churnkey's modern, beautiful, and effective payment update flow with your brand styles.
                  </p>
                  <div class="mt-6">
                    <a
                      href="/pricing/?for=dunning"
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
                  class="w-full lg:absolute lg:left-0 lg:h-full lg:w-auto lg:max-w-none"
                  src="/images/samples/features/failed-payments/payment-wall.png"
                  alt="Improvements Made For You Over Time"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="mt-24">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-32 lg:max-w-none lg:mx-0 lg:px-0 lg:col-start-2">
              <div>
                <div class="uppercase tracking-widest text-sm font-bold text-brand-purple">
                  Exclusion Lists
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-bold text-brand-black">
                    Prevent certain accounts from receiving automated campaigns
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    Whether it's a high-touch relationship or a segment of customers you don't want to disturb, it's easy to exclude accounts from receiving dunning campaigns. Because your customer base is different. And it's not a monolith. 
                  </p>
                  <div class="mt-6">
                    <a
                      href="/pricing/?for=dunning"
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
                  src="/images/samples/features/failed-payments/exclusion-lists.svg"
                  alt="Churnkey Payment Recovery Exclusion Lists"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="relative">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24 pt-16">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-16 lg:max-w-none lg:mx-0 lg:px-0">
              <div>
                <div class="uppercase tracking-widest text-sm font-bold text-brand-purple">
                  Clear Metrics
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-bold text-brand-black">
                    Track recovered revenue, failed payment reasons, campaign progress, and more
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    You'll always have the right data at your fingertips in real-time so you can make the most relevant decisions. Debit cards failing more often? Campaign underperforming? You'll know right away so you can act quickly for your business.
                  </p>
                  <div class="mt-6">
                    <a
                      href="/pricing/?for=dunning"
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
                  class="w-full lg:absolute lg:left-0 lg:h-full lg:w-auto lg:max-w-none"
                  src="/images/samples/features/failed-payments/chaos.png"
                  alt="Improvements Made For You Over Time"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>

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
import Testimonial from '@/components/UI/Testimonial.vue';

const meta = {
  title: `Personalized Failed Payment Recovery That Lowers Involuntary Churn | Churnkey`,
  description: 'Focus on building your business. We recover failed payments for you.',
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
