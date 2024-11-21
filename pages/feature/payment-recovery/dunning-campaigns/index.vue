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
              Dunning Campaigns
            </h1>
            <h2 class="text-4xl md:text-5xl font-semibold text-brand-black my-5 leading-tight">
              With hard card declines on the rise, where do you turn?
            </h2>
            <h3 class="mt-4 pb-8 text-2xl font-medium text-brand-brown max-w-screen-lg mx-auto">
              Churnkey's personalized email, SMS, and in-app payment recovery solutions maximize revenue recovery while
              respecting your customers' experience.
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
                  class="cursor-pointer w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-semibold rounded-md  bg-white hover:bg-gray-50 md:py-4 md:text-lg md:px-10"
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
    <main class="lg:relative bg-[#FCF7F3] max-w-6xl mx-auto py-20 md:rounded-3xl lg:mt-12 mb-12 mt-16">
      <section>
        <div class="container max-w-screen-xl mb-10 lg:px-20">
          <nuxt-img
            placeholder
            class="mb-10 w-16 inline-block -mt-36"
            src="/images/samples/logo-badge.svg"
            alt="No Churn"
          />
          <h2 class="text-3xl md:text-4xl font-semibold text-brand-black mb-6">
            When payment retries come up against hard declines,
            <span class="text-brand-green">it's time for a new strategy</span> to win back hard-won customers.
          </h2>
          <p class="text-xl md:text-3xl font-medium text-brand-brown">
            But it's tough to spin this one up on your own,
            <span class="text-brand-black font-semibold">harder even to optimize it</span> across multiple channels.
            Email, SMS, in-app messaging, and more
            <span class="text-brand-black font-semibold">require a monetization team you don't have</span>.
          </p>
        </div>
      </section>

      <!-- Solution -->
      <section>
        <div class="container max-w-screen-xl mt-18 lg:px-20">
          <p class="text-xl md:text-3xl font-medium text-brand-brown">
            Because every one of your customers is unique: they speak different languages, live in different time zones,
            subscribe to different plans, and use different payment methods.
            <span class="font-semibold text-brand-black"
              >In an industry first, Churnkey makes it easy to segment payment recovery campaigns</span
            >—so every message is personal, relevant, and timely.
          </p>
        </div>

        <!-- Transition & Overview -->
        <div class="container max-w-screen-xl mt-20 md:visible text-center">
          <h2 class="text-2xl font-semibold text-left text-brand-black">
            It's all part of our Payment Recovery suite...
          </h2>
          <div class="mt-8 max-w-2xl lg:max-w-none">
            <dl class="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
              <div class="flex flex-col text-left">
                <dt class="text-base font-semibold leading-">
                  <div class="mb-6 flex h-10 w-10 rounded-lg">
                    <img src="~/static/images/brand/nav-retries.svg" />
                  </div>
                  Precision Retries
                </dt>
                <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
                  <p class="flex-auto">
                    Optimized retry schedules and tactics enhanced by machine learning and adapted for your business'
                    bespoke needs. Works effectively with banks without customer intervention.
                  </p>
                  <p class="mt-6">
                    <a href="../payment-recovery/payment-retries" class="text-base font-semibold leading-7 "
                      >Learn more <span aria-hidden="true">→</span></a
                    >
                  </p>
                </dd>
              </div>
              <div class="flex flex-col text-left">
                <dt class="text-base font-semibold leading-7 text-brand-black">
                  <div class="mb-6 flex h-10 w-10 rounded-lg">
                    <img src="~/static/images/brand/nav-campaigns.svg" />
                  </div>
                  Omnichannel Campaigns
                </dt>
                <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
                  <p class="flex-auto">
                    When retries can't solve a failed payment, Churnkey's omnichannel infrastructure gets to work across
                    every possible channel, segmented in every possible way.
                  </p>
                </dd>
              </div>
              <div class="flex flex-col text-left">
                <dt class="text-base font-semibold leading-7 text-brand-black">
                  <div class="mb-6 flex h-10 w-10 rounded-lg">
                    <img src="~/static/images/brand/nav-wall.svg" />
                  </div>
                  Payment Recovery Wall
                </dt>
                <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
                  <p class="flex-auto">
                    When retries and campaigns aren't enough, deploy in-app messaging to prevent usage in past-due
                    accounts. Completely configurable, intelligent, and tasteful.
                  </p>
                  <p class="mt-6">
                    <a href="../payment-recovery" class="text-base font-semibold leading-7 "
                      >Learn more <span aria-hidden="true">→</span></a
                    >
                  </p>
                </dd>
              </div>
            </dl>
          </div>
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
          <img src="/images/samples/features/failed-payments/showcase-metrics.jpg" class="w-[440px]" loading="lazy" />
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
                <div class="uppercase tracking-widest text-sm font-semibold text-brand-purple">
                  Email Campaigns
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-semibold text-brand-black">
                    Deploy verified, personalized, and segmented email campaigns at scale
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    Whether you'd like Churnkey to build your campaigns for you, or if you'd like to segment,
                    personalize, localize, and control message timing, our modern email campaign infrastructure has you
                    covered.
                  </p>
                  <dl class="mt-6 max-w-xl space-y-8 text-base leading-7 text-brand-brown lg:max-w-none">
                    <div class="relative pl-9">
                      <dt class="inline font-semibold text-brand-black">
                        <img class="absolute left-1 top-1 h-5 w-5" src="/images/brand/nav-segments.svg" />
                        Send from your verified domain &mdash;
                      </dt>
                      {{ ' ' }}
                      <dd class="inline">
                        signing your domain, verifying sender addresses, and creating white-labeled subdomains increase
                        deliverability, trust, and conversions. We make this a breeze.
                      </dd>
                    </div>
                  </dl>
                  <dl class="mt-6 max-w-xl space-y-8 text-base leading-7 text-brand-brown lg:max-w-none">
                    <div class="relative pl-9">
                      <dt class="inline font-semibold text-brand-black">
                        <img class="absolute left-1 top-1 h-5 w-5" src="/images/brand/nav-integrations.svg" />
                        Pipe in key customer data &mdash;
                      </dt>
                      {{ ' ' }}
                      <dd class="inline">
                        by leveraging your business' bespoke customer attributes, create highly-targeted dunning
                        segments that take into account plan, type, duration, and so much more.
                      </dd>
                    </div>
                  </dl>
                  <dl class="mt-6 max-w-xl space-y-8 text-base leading-7 text-brand-brown lg:max-w-none">
                    <div class="relative pl-9">
                      <dt class="inline font-semibold text-brand-black">
                        <img class="absolute left-1 top-1 h-5 w-5" src="/images/brand/nav-recordings.svg" />
                        Control design and messaging &mdash;
                      </dt>
                      {{ ' ' }}
                      <dd class="inline">
                        match your dunning emails to your brand guidelines with ease. Push campaign copy changes with
                        one click. Preview campaign scenarios for any invoice or customer ID.
                      </dd>
                    </div>
                  </dl>
                  <div class="mt-6">
                    <a
                      href="/pricing/"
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
          <div class="mt-24">
            <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
              <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-32 lg:max-w-none lg:mx-0 lg:px-0 lg:col-start-2">
                <div>
                  <div class="uppercase tracking-widest text-sm font-semibold text-brand-purple">
                    SMS Campaigns
                  </div>
                  <div class="mt-6">
                    <h2 class="text-3xl font-semibold text-brand-black">
                      See 3-4x more recoveries than email by leveraging SMS
                    </h2>
                    <p class="mt-4 text-lg text-brand-brown">
                      SMS is a natural extension of our messaging ecosystem. Simply toggle on SMS as a channel,
                      customize the copy if you'd like, and Churnkey will take care of the rest.
                    </p>
                    <dl class="mt-6 max-w-xl space-y-8 text-base leading-7 text-brand-brown lg:max-w-none">
                      <div class="relative pl-9">
                        <dt class="inline font-semibold text-brand-black">
                          <img class="absolute left-1 top-1 h-5 w-5" src="/images/brand/nav-segments.svg" />
                          Send from a local number &mdash;
                        </dt>
                        {{ ' ' }}
                        <dd class="inline">
                          have a customer base that lives within certain area codes? No problem. We can provision local
                          numbers to increase trust and response rates.
                        </dd>
                      </div>
                    </dl>
                    <dl class="mt-6 max-w-xl space-y-8 text-base leading-7 text-brand-brown lg:max-w-none">
                      <div class="relative pl-9">
                        <dt class="inline font-semibold text-brand-black">
                          <img class="absolute left-1 top-1 h-5 w-5" src="/images/brand/nav-integrations.svg" />
                          Peace of mind &mdash;
                        </dt>
                        {{ ' ' }}
                        <dd class="inline">
                          since SMS has a 98% open rate (versus ~20% for email), you want to ensure every detail is
                          correct. Preview any message inline, or send yourself on-demand testing campaigns.
                        </dd>
                      </div>
                    </dl>
                    <dl class="mt-6 max-w-xl space-y-8 text-base leading-7 text-brand-brown lg:max-w-none">
                      <div class="relative pl-9">
                        <dt class="inline font-semibold text-brand-black">
                          <img class="absolute left-1 top-1 h-5 w-5" src="/images/brand/nav-recordings.svg" />
                          One-tap links &mdash;
                        </dt>
                        {{ ' ' }}
                        <dd class="inline">
                          every SMS comes with a pre-signed URL that uses your verified subdomain. The result? Increased
                          trust plus guaranteed conversion rates on our mobile-optimized checkout flow.
                        </dd>
                      </div>
                    </dl>
                    <div class="mt-6">
                      <a
                        href="/pricing/"
                        class="inline-flex px-4 py-2 border border-transparent text-base font-semibold rounded-md shadow-sm text-white bg-brand-blue hover:bg-brand-blue-700"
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
          <div class="mt-24">
            <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
              <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-16 lg:max-w-none lg:mx-0 lg:px-0">
                <div>
                  <div class="uppercase tracking-widest text-sm font-semibold text-brand-purple">
                    In-App Messaging
                  </div>
                  <div class="mt-6">
                    <h2 class="text-3xl font-semibold text-brand-black">
                      Our Payment Wall intelligently restricts access to cancelled customers
                    </h2>
                    <p class="mt-4 text-lg text-brand-brown">
                      Improve recovery rates by 12-17% with a tasteful in-app payment reminder. Fully configurable to be
                      as flexible as you need it to be.
                    </p>
                    <dl class="mt-6 max-w-xl space-y-8 text-base leading-7 text-brand-brown lg:max-w-none">
                      <div class="relative pl-9">
                        <dt class="inline font-semibold text-brand-black">
                          <img class="absolute left-1 top-1 h-5 w-5" src="/images/brand/nav-segments.svg" />
                          Simple to deploy within your app &mdash;
                        </dt>
                        {{ ' ' }}
                        <dd class="inline">
                          block feature access across your entire experience, or just display on specific views.
                          Completely up to you.
                        </dd>
                      </div>
                    </dl>
                    <dl class="mt-6 max-w-xl space-y-8 text-base leading-7 text-brand-brown lg:max-w-none">
                      <div class="relative pl-9">
                        <dt class="inline font-semibold text-brand-black">
                          <img class="absolute left-1 top-1 h-5 w-5" src="/images/brand/nav-integrations.svg" />
                          Collect new card data inline &mdash;
                        </dt>
                        {{ ' ' }}
                        <dd class="inline">
                          no unnecessary pageloads or click-outs. Customers can update their card right away so they can
                          get back to using your product.
                        </dd>
                      </div>
                    </dl>
                    <dl class="mt-6 max-w-xl space-y-8 text-base leading-7 text-brand-brown lg:max-w-none">
                      <div class="relative pl-9">
                        <dt class="inline font-semibold text-brand-black">
                          <img class="absolute left-1 top-1 h-5 w-5" src="/images/brand/nav-recordings.svg" />
                          Control design and behavior &mdash;
                        </dt>
                        {{ ' ' }}
                        <dd class="inline">
                          match the Payment Wall to your brand, copywriting style, and more. Decide how aggressive or
                          lenient you'd like to be with our "soft" restriction toggles.
                        </dd>
                      </div>
                    </dl>
                    <div class="mt-6">
                      <a
                        href="/pricing/"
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
                    src="/images/samples/features/failed-payments/payment-wall.png"
                    alt="In-App Failed Payment Wall"
                  />
                </div>
              </div>
            </div>
          </div>
          <div class="mt-24">
            <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
              <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-32 lg:max-w-none lg:mx-0 lg:px-0 lg:col-start-2">
                <div>
                  <div class="uppercase tracking-widest text-sm font-semibold text-brand-purple">
                    Billing Contact API
                  </div>
                  <div class="mt-6">
                    <h2 class="text-3xl font-semibold text-brand-black">
                      Whether it's an account admin, a workspace owner, or a billing contact, we got you
                    </h2>
                    <p class="mt-4 text-lg text-brand-brown">
                      If your product supports multiple seats or roles, payment recovery campaigns can get tricky. Who's the right person to contact? Should you loop in multiple people? How does that even work? With our <span class="font-semibold text-brand-black">Billing Contacts API</span>, this just got a whole lot easier.
                    </p>
                    <dl class="mt-6 max-w-xl space-y-8 text-base leading-7 text-brand-brown lg:max-w-none">
                      <div class="relative pl-9">
                        <dt class="inline font-semibold text-brand-black">
                          <img class="absolute left-1 top-1 h-5 w-5" src="/images/brand/nav-segments.svg" />
                          Send from a local number &mdash;
                        </dt>
                        {{ ' ' }}
                        <dd class="inline">
                          have a customer base that lives within certain area codes? No problem. We can provision local
                          numbers to increase trust and response rates.
                        </dd>
                      </div>
                    </dl>
                    <dl class="mt-6 max-w-xl space-y-8 text-base leading-7 text-brand-brown lg:max-w-none">
                      <div class="relative pl-9">
                        <dt class="inline font-semibold text-brand-black">
                          <img class="absolute left-1 top-1 h-5 w-5" src="/images/brand/nav-integrations.svg" />
                          Peace of mind &mdash;
                        </dt>
                        {{ ' ' }}
                        <dd class="inline">
                          since SMS has a 98% open rate (versus ~20% for email), you want to ensure every detail is
                          correct. Preview any message inline, or send yourself on-demand testing campaigns.
                        </dd>
                      </div>
                    </dl>
                    <dl class="mt-6 max-w-xl space-y-8 text-base leading-7 text-brand-brown lg:max-w-none">
                      <div class="relative pl-9">
                        <dt class="inline font-semibold text-brand-black">
                          <img class="absolute left-1 top-1 h-5 w-5" src="/images/brand/nav-recordings.svg" />
                          One-tap links &mdash;
                        </dt>
                        {{ ' ' }}
                        <dd class="inline">
                          every SMS comes with a pre-signed URL that uses your verified subdomain. The result? Increased
                          trust plus guaranteed conversion rates on our mobile-optimized checkout flow.
                        </dd>
                      </div>
                    </dl>
                    <div class="mt-6">
                      <a
                        href="/pricing/"
                        class="inline-flex px-4 py-2 border border-transparent text-base font-semibold rounded-md shadow-sm text-white bg-brand-blue hover:bg-brand-blue-700"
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

    <FeatureGrid />

    <!-- End Feature Matrix -->

    <section class="mt-8 pb-16">
      <call-to-action></call-to-action>
    </section>
  </div>
</template>

<script>
import CallToAction from '@/components/UI/CallToAction.vue';
import Features from '@/components/UI/Features.vue';
import Testimonial from '@/components/UI/Testimonial.vue';
import FeatureGrid from '@/components/UI/FeatureGrid.vue';

const meta = {
  title: `Omnichannel Payment Recovery Campaigns | Churnkey`,
  description: 'Dunning campaigns that are personal, unobtrusive, and effective.',
  image: 'https://churnkey.co/img/og-img-2024.jpg',
};

export default {
  name: 'ExampleProduct',
  components: {
    CallToAction,
    Features,
    Testimonial,
    FeatureGrid,
  },
  data() {
    return {
      activeFaq: [],
      showMoreFeatures: false,
    };
  },
  methods: {},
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
