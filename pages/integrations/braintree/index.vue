<template>
  <div>
    <div class="mx-auto max-w-7xl px-6 py-12 lg:flex lg:items-center lg:gap-x-10 lg:px-8">
      <div class="mx-auto max-w-2xl lg:mx-0 lg:flex-auto">
        <div class="flex">
          <div class="relative flex items-center gap-x-4 rounded bg-brand-light-sand py-1 px-4 text-sm leading-6">
            <span class="font-bold text-brand-brown">Core Integration</span>
            <span class="h-4 w-px bg-brand-sand" aria-hidden="true" />
            <a href="/integrations/" class="flex items-center gap-x-1 text-brand-blue font-semibold">
              <span class="absolute inset-0" aria-hidden="true" />
              See all integrations<span class="animate-arrow"
                ><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs"
              /></span>
            </a>
          </div>
        </div>
        <h1 class="mt-10 text-4xl font-bold tracking-tight text-brand-black sm:text-6xl">
          Churnkey ↔️ Braintree Integration
        </h1>
        <p class="mt-6 text-2xl text-brand-brown">
          With Churnkey's Braintree integration, connect your account to unlock boosted revenue, dynamic offers,
          customer timelines, and more.
        </p>
        <div class="mt-10 flex items-center gap-x-6">
          <a
            href="https://app.churnkey.co/register"
            class="rounded-md bg-brand-blue px-6 py-3 text-base font-semibold leading-7 text-white shadow-sm hover:bg-brand-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 "
            >Connect Braintree</a
          >
        </div>
      </div>
      <div class="mt-16 sm:mt-24 lg:mt-0 lg:flex-shrink-0 lg:flex-grow rounded-2xl">
        <img
          class="mx-auto w-96  drop-shadow-xl rounded-3xl"
          src="~/static/images/integrations/braintree/braintree-integration-hero.svg"
          alt=""
        />
      </div>
    </div>

    <!-- Transition & Overview -->
    <div class="container max-w-screen-xl mt-20 md:visible text-center">
      <h2 class="md:text-5xl text-3xl font-semibold text-center text-brand-black">
        With our Braintree integration, we’re everything your
        <span class="text-brand-green">customer-obsessed team</span> needs to improve retention, automatically.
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
              <p class="flex-auto">
                Lower cancellations automatically while making customers happier and driving more revenue. Use the best
                cancel flow in the business and reduce active churn up to 51%.
              </p>
              <p class="mt-6">
                <a href="/feature/cancel-flows" class="text-base font-semibold leading-7 text-indigo-600"
                  >Learn more <span aria-hidden="true">→</span></a
                >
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
              <p class="flex-auto">
                See how customers respond over time to invoices, offers, price changes, and more. It's the essential
                link between your billing and customer success initiatives.
              </p>
              <p class="mt-6">
                <a href="/feature/customer-timelines" class="text-base font-semibold leading-7 text-indigo-600"
                  >Learn more <span aria-hidden="true">→</span></a
                >
              </p>
            </dd>
          </div>
          <div class="flex flex-col text-left">
            <dt class="text-base font-semibold leading-7 text-brand-black">
              <div class="mb-6 flex h-10 w-10 rounded-lg">
                <img src="~/static/images/brand/nav-insight-ai.svg" />
              </div>
              Powerful Metrics
            </dt>
            <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
              <p class="flex-auto">
                See how healthy your customer base is at a glance. Understand the top reasons why they leave your
                product and what made them stay. Keep an eye on accounts that seem to be thinking about leaving.
              </p>
              <p class="mt-6">
                <a href="/feature/cancellation-insights" class="text-base font-semibold leading-7 text-indigo-600"
                  >Learn more <span aria-hidden="true">→</span></a
                >
              </p>
            </dd>
          </div>
        </dl>
      </div>
    </div>

    <!--  How It Works -->
    <div class="container max-w-screen-xl mt-36 md:visible text-center">
      <h2 class="md:text-3xl text-3xl font-semibold text-center text-brand-black">
        How our Braintree integration works...
      </h2>
      <nuxt-img
        loading="lazy"
        placeholder
        class="w-full mt-8 mb-12 max-w-4xl mx-auto"
        src="/images/integrations/braintree/braintree-workflow.png"
      />
      <div class="mx-auto mt-12 max-w-2xl lg:max-w-none">
        <dl class="grid max-w-xl grid-cols-1 gap-x-8 gap-y-8 lg:max-w-none lg:grid-cols-3">
          <div class="flex flex-col text-left">
            <dt class="text-base font-semibold leading-">
              <div class="mb-6 flex h-10 w-10 rounded-full bg-brand-light-blue align-center">
                <div class="font-bold pt-1.5 inline-block align-middle text-brand-blue h-10 w-10 text-center">1</div>
              </div>
              Grant Churnkey API access to your Braintree account
            </dt>
            <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
              <p class="flex-auto">
                We'll start ingesting your data down to the invoice level as you get your account ready to launch.
              </p>
            </dd>
          </div>
          <div class="flex flex-col text-left">
            <dt class="text-base font-semibold leading-7 text-brand-black">
              <div class="mb-6 flex h-10 w-10 rounded-full bg-brand-light-blue align-center">
                <div class="font-bold pt-1.5 inline-block align-middle text-brand-blue h-10 w-10 text-center">2</div>
              </div>
              Process cancellations and apply offers
            </dt>
            <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
              <p class="flex-auto">
                From pauses to plan changes to discounts and everything in between, Churnkey uses all the tools at our
                disposal to reduce voluntary churn.
              </p>
            </dd>
          </div>
          <div class="flex flex-col text-left">
            <dt class="text-base font-semibold leading-7 text-brand-black">
              <div class="mb-6 flex h-10 w-10 rounded-full bg-brand-light-blue align-center">
                <div class="font-bold pt-1.5 inline-block align-middle text-brand-blue h-10 w-10 text-center">3</div>
              </div>
              Uncover business insights
            </dt>
            <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
              <p class="flex-auto">
                Gather cancellation feedback, track detailed churn and revenue data, and let our
                <a href="/feature/customer-insights-ai">AI get to work</a> on processing your qualitative feedback.
              </p>
            </dd>
          </div>
          <div class="flex flex-col text-left">
            <dt class="text-base font-semibold leading-7 text-brand-black">
              <div class="mb-6 flex h-10 w-10 rounded-full bg-brand-light-blue align-center">
                <div class="font-bold pt-1.5 inline-block align-middle text-brand-blue h-10 w-10 text-center">4</div>
              </div>
              Reinvest boosted revenue
            </dt>
            <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
              <p class="flex-auto">
                Leveraging our robust tracking infrastructure, you'll know how much revenue Churnkey boosted for you by
                lowering voluntary churn.
              </p>
            </dd>
          </div>
          <div class="flex flex-col text-left">
            <dt class="text-base font-semibold leading-7 text-brand-black">
              <div class="mb-6 flex h-10 w-10 rounded-full bg-brand-light-blue align-center">
                <div class="font-bold pt-1.5 inline-block align-middle text-brand-blue h-10 w-10 text-center">5</div>
              </div>
              Leverage Customer Timelines
            </dt>
            <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
              <p class="flex-auto">
                See how customers respond to invoices, cancel flows, offers, and their reactivations. It's the essential
                link between your billing and retention efforts.
              </p>
            </dd>
          </div>
        </dl>
      </div>
    </div>

    <!--  Alternating TUI -->
    <template>
      <div class="relative bg-white py-16 overflow-hidden">
        <div class="">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-32 lg:max-w-none lg:mx-0 lg:px-0 lg:col-start-2">
              <div>
                <div class="uppercase tracking-widest text-sm font-bold text-brand-purple">
                  Leverage Your Braintree Billing Data
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-bold text-brand-black">
                    One connection unlocks everything you need to boost subscription retention
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    Connecting Churnkey to Braintree unlocks our full suite of automated retention products. With little
                    effort, you'll boost revenue by reducing churn automatically through our
                    <a href="/feature/cancel-flows">personalized cancel flows</a>.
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
                  src="/images/integrations/braintree/integration-1.png"
                  alt="Sync Key Metrics"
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
                  AI Always Working in the Background
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-bold text-brand-black">
                    Gain product improvement superpowers without a data scientist
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    <a href="/feature/customer-insights-ai">Our AI collects, analyzes, and sorts</a> every bit of
                    qualitative feedback you get. It's an essential complement to the quantitative data, revealing areas
                    where your product is worthy of praise, where it's technically broken, and all the ways people might
                    feel like you're not delivering value. All this. Without a data scientist.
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
                  class="w-full lg:absolute lg:left-0 lg:h-full lg:w-auto lg:max-w-none"
                  src="/images/samples/features/insights-ai/feature-2.png"
                  alt="Always Working in the Background"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-32 lg:max-w-none lg:mx-0 lg:px-0 lg:col-start-2">
              <div>
                <div class="uppercase tracking-widest text-sm font-bold text-brand-purple">
                  A/B Testing Out of the Box
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-bold text-brand-black">
                    Simplify your decisionmaking process with cancel flow A/B tests
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    A/B tests are easy to deploy from within the Churnkey admin and don't require any intervention from
                    data or engineering teams. We handle experimentation for you, deterministically randomizing cancel
                    flow sessions based on customer ID.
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
                  src="/images/samples/features/metrics/feature-2.png"
                  alt="Cancel Flow A-B Testing"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>

    <div class="container max-w-screen-xl mt-24 mb-16 lg:px-36 text-center">
      <p class="text-3xl md:text-4xl font-semibold mb-12">
        Explore all of our integrations...
      </p>
      <ul role="list" class=" text-left grid grid-cols-1 gap-x-12 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        <li class="group relative flex flex-col items-start">
          <img
            alt=""
            src="/images/integrations/stripe-slate.svg"
            decoding="async"
            data-nimg="1"
            class="w-24 mt-4"
            loading="lazy"
            style="color:transparent"
          />
          <h2 class="mt-6 text-base font-semibold text-brand-black">
            <div
              class="absolute -inset-y-6 -inset-x-4 z-0 scale-95 bg-brand-light-sand opacity-0 transition group-hover:scale-100 group-hover:opacity-100 sm:-inset-x-6 sm:rounded-2xl"
            ></div>
            <a href="/integrations/stripe/"
              ><span class="absolute -inset-y-6 -inset-x-4 z-20 sm:-inset-x-6 sm:rounded-2xl"></span
              ><span class="relative z-10 text-brand-black">Stripe</span></a
            >
          </h2>
          <p class="relative z-10 mt-2 text-sm text-brand-brown">
            Connect to Stripe and you'll unlock boosted revenue, dynamic offers, payment recoveries, customer timelines,
            and more.
          </p>
          <p
            class="relative z-10 mt-6 flex text-sm font-medium text-brand-blue transition group-hover:text-brand-green"
          >
            <svg width="20" height="20" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="16" cy="16" r="16" fill="#B4FFE0" />
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M9.14307 14.1426C9.14307 11.3812 11.3624 9.14258 14.1431 9.14258C16.9045 9.14258 19.1431 11.3619 19.1431 14.1426C19.1431 16.904 16.9237 19.1426 14.1431 19.1426C11.3816 19.1426 9.14307 16.9233 9.14307 14.1426Z"
                fill="#28A671"
                fill-opacity="0.8"
              />
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M13.1431 19.1426C13.1431 16.3812 15.3624 14.1426 18.1431 14.1426C20.9045 14.1426 23.1431 16.3619 23.1431 19.1426C23.1431 21.904 20.9237 24.1426 18.1431 24.1426C15.3816 24.1426 13.1431 21.9233 13.1431 19.1426Z"
                fill="#063622"
                fill-opacity="0.8"
              />
            </svg>

            <span class="ml-2">Explore Stripe Integration</span>
          </p>
        </li>
        <li class="group relative flex flex-col items-start">
          <img
            alt=""
            src="/images/integrations/chargebee.svg"
            decoding="async"
            data-nimg="1"
            class="w-28 mt-4"
            loading="lazy"
            style="color:transparent"
          />
          <h2 class="mt-6 text-base font-semibold text-brand-black">
            <div
              class="absolute -inset-y-6 -inset-x-4 z-0 scale-95 bg-brand-light-sand opacity-0 transition group-hover:scale-100 group-hover:opacity-100 sm:-inset-x-6 sm:rounded-2xl"
            ></div>
            <a href="/integrations/chargebee/"
              ><span class="absolute -inset-y-6 -inset-x-4 z-20 sm:-inset-x-6 sm:rounded-2xl"></span
              ><span class="relative z-10 text-brand-black">Chargebee</span></a
            >
          </h2>
          <p class="relative z-10 mt-2 text-sm text-brand-brown">
            Connect to Chargebee and you'll unlock boosted revenue, dynamic offers, customer timelines, and more.
          </p>
          <p
            class="relative z-10 mt-6 flex text-sm font-medium text-brand-blue transition group-hover:text-brand-green"
          >
            <svg width="20" height="20" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="16" cy="16" r="16" fill="#B4FFE0" />
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M9.14307 14.1426C9.14307 11.3812 11.3624 9.14258 14.1431 9.14258C16.9045 9.14258 19.1431 11.3619 19.1431 14.1426C19.1431 16.904 16.9237 19.1426 14.1431 19.1426C11.3816 19.1426 9.14307 16.9233 9.14307 14.1426Z"
                fill="#28A671"
                fill-opacity="0.8"
              />
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M13.1431 19.1426C13.1431 16.3812 15.3624 14.1426 18.1431 14.1426C20.9045 14.1426 23.1431 16.3619 23.1431 19.1426C23.1431 21.904 20.9237 24.1426 18.1431 24.1426C15.3816 24.1426 13.1431 21.9233 13.1431 19.1426Z"
                fill="#063622"
                fill-opacity="0.8"
              />
            </svg>

            <span class="ml-2">Explore Chargebee Integration</span>
          </p>
        </li>
        <li class="group relative flex flex-col items-start">
          <img
            alt=""
            src="/images/integrations/braintree.svg"
            decoding="async"
            data-nimg="1"
            class="w-32 mt-4"
            loading="lazy"
            style="color:transparent"
          />
          <h2 class="mt-6 text-base font-semibold text-brand-black">
            <div
              class="absolute -inset-y-6 -inset-x-4 z-0 scale-95 bg-brand-light-sand opacity-0 transition group-hover:scale-100 group-hover:opacity-100 sm:-inset-x-6 sm:rounded-2xl"
            ></div>
            <a href="/integrations/braintree/"
              ><span class="absolute -inset-y-6 -inset-x-4 z-20 sm:-inset-x-6 sm:rounded-2xl"></span
              ><span class="relative z-10 text-brand-black">Braintree</span></a
            >
          </h2>
          <p class="relative z-10 mt-2 text-sm text-brand-brown">
            Connect to Braintree and you'll unlock boosted revenue, dynamic offers, customer timelines, and more.
          </p>
          <p
            class="relative z-10 mt-6 flex text-sm font-medium text-brand-blue transition group-hover:text-brand-green"
          >
            <svg width="20" height="20" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="16" cy="16" r="16" fill="#B4FFE0" />
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M9.14307 14.1426C9.14307 11.3812 11.3624 9.14258 14.1431 9.14258C16.9045 9.14258 19.1431 11.3619 19.1431 14.1426C19.1431 16.904 16.9237 19.1426 14.1431 19.1426C11.3816 19.1426 9.14307 16.9233 9.14307 14.1426Z"
                fill="#28A671"
                fill-opacity="0.8"
              />
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M13.1431 19.1426C13.1431 16.3812 15.3624 14.1426 18.1431 14.1426C20.9045 14.1426 23.1431 16.3619 23.1431 19.1426C23.1431 21.904 20.9237 24.1426 18.1431 24.1426C15.3816 24.1426 13.1431 21.9233 13.1431 19.1426Z"
                fill="#063622"
                fill-opacity="0.8"
              />
            </svg>

            <span class="ml-2">Explore Braintree Integration</span>
          </p>
        </li>
        <li class="group relative flex flex-col items-start">
          <img
            alt=""
            src="/images/integrations/paddle.svg"
            decoding="async"
            data-nimg="1"
            class="w-28 mt-4"
            loading="lazy"
            style="color:transparent"
          />
          <h2 class="mt-6 text-base font-semibold text-brand-black">
            <div
              class="absolute -inset-y-6 -inset-x-4 z-0 scale-95 bg-brand-light-sand opacity-0 transition group-hover:scale-100 group-hover:opacity-100 sm:-inset-x-6 sm:rounded-2xl"
            ></div>
            <a href="/integrations/paddle/"
              ><span class="absolute -inset-y-6 -inset-x-4 z-20 sm:-inset-x-6 sm:rounded-2xl"></span
              ><span class="relative z-10 text-brand-black">Paddle</span></a
            >
          </h2>
          <p class="relative z-10 mt-2 text-sm text-brand-brown">
            Connect to Paddle and you'll unlock boosted revenue, dynamic offers, customer timelines, and more.
          </p>
          <p
            class="relative z-10 mt-6 flex text-sm font-medium text-brand-blue transition group-hover:text-brand-green"
          >
            <svg width="20" height="20" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="16" cy="16" r="16" fill="#B4FFE0" />
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M9.14307 14.1426C9.14307 11.3812 11.3624 9.14258 14.1431 9.14258C16.9045 9.14258 19.1431 11.3619 19.1431 14.1426C19.1431 16.904 16.9237 19.1426 14.1431 19.1426C11.3816 19.1426 9.14307 16.9233 9.14307 14.1426Z"
                fill="#28A671"
                fill-opacity="0.8"
              />
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M13.1431 19.1426C13.1431 16.3812 15.3624 14.1426 18.1431 14.1426C20.9045 14.1426 23.1431 16.3619 23.1431 19.1426C23.1431 21.904 20.9237 24.1426 18.1431 24.1426C15.3816 24.1426 13.1431 21.9233 13.1431 19.1426Z"
                fill="#063622"
                fill-opacity="0.8"
              />
            </svg>

            <span class="ml-2">Explore Paddle Integration</span>
          </p>
        </li>
        <li class="group relative flex flex-col items-start">
          <img
            alt=""
            src="/images/integrations/zuora.svg"
            decoding="async"
            data-nimg="1"
            class="w-24 mt-4"
            loading="lazy"
            style="color:transparent"
          />
          <h2 class="mt-6 text-base font-semibold text-brand-black">
            <div
              class="absolute -inset-y-6 -inset-x-4 z-0 scale-95 bg-brand-light-sand opacity-0 transition group-hover:scale-100 group-hover:opacity-100 sm:-inset-x-6 sm:rounded-2xl"
            ></div>
            <a href="/integrations/zuora/"
              ><span class="absolute -inset-y-6 -inset-x-4 z-20 sm:-inset-x-6 sm:rounded-2xl"></span
              ><span class="relative z-10 text-brand-black">Zuora</span></a
            >
          </h2>
          <p class="relative z-10 mt-2 text-sm text-brand-brown">
            Connect to Zuora and you'll unlock boosted revenue, dynamic offers, customer timelines, and more.
          </p>
          <p
            class="relative z-10 mt-6 flex text-sm font-medium text-brand-blue transition group-hover:text-brand-green"
          >
            <svg width="20" height="20" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="16" cy="16" r="16" fill="#B4FFE0" />
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M9.14307 14.1426C9.14307 11.3812 11.3624 9.14258 14.1431 9.14258C16.9045 9.14258 19.1431 11.3619 19.1431 14.1426C19.1431 16.904 16.9237 19.1426 14.1431 19.1426C11.3816 19.1426 9.14307 16.9233 9.14307 14.1426Z"
                fill="#28A671"
                fill-opacity="0.8"
              />
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M13.1431 19.1426C13.1431 16.3812 15.3624 14.1426 18.1431 14.1426C20.9045 14.1426 23.1431 16.3619 23.1431 19.1426C23.1431 21.904 20.9237 24.1426 18.1431 24.1426C15.3816 24.1426 13.1431 21.9233 13.1431 19.1426Z"
                fill="#063622"
                fill-opacity="0.8"
              />
            </svg>

            <span class="ml-2">Explore Zuora Integration</span>
          </p>
        </li>
        <li class="group relative flex flex-col items-start">
          <img
            alt=""
            src="/images/integrations/slack.svg"
            decoding="async"
            data-nimg="1"
            class="w-28 mt-4"
            loading="lazy"
            style="color:transparent"
          />
          <h2 class="mt-6 text-base font-semibold text-brand-black">
            <div
              class="absolute -inset-y-6 -inset-x-4 z-0 scale-95 bg-brand-light-sand opacity-0 transition group-hover:scale-100 group-hover:opacity-100 sm:-inset-x-6 sm:rounded-2xl"
            ></div>
            <a href="/integrations/slack/"
              ><span class="absolute -inset-y-6 -inset-x-4 z-20 sm:-inset-x-6 sm:rounded-2xl"></span
              ><span class="relative z-10 text-brand-black">Slack</span></a
            >
          </h2>
          <p class="relative z-10 mt-2 text-sm text-brand-brown">
            Connect to Slack and your team can experience cancel flow sessions as they happen in a dedicated channel.
          </p>
          <p
            class="relative z-10 mt-6 flex text-sm font-medium text-brand-blue transition group-hover:text-brand-green"
          >
            <svg width="20" height="20" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="16" cy="16" r="16" fill="#B4FFE0" />
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M9.14307 14.1426C9.14307 11.3812 11.3624 9.14258 14.1431 9.14258C16.9045 9.14258 19.1431 11.3619 19.1431 14.1426C19.1431 16.904 16.9237 19.1426 14.1431 19.1426C11.3816 19.1426 9.14307 16.9233 9.14307 14.1426Z"
                fill="#28A671"
                fill-opacity="0.8"
              />
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M13.1431 19.1426C13.1431 16.3812 15.3624 14.1426 18.1431 14.1426C20.9045 14.1426 23.1431 16.3619 23.1431 19.1426C23.1431 21.904 20.9237 24.1426 18.1431 24.1426C15.3816 24.1426 13.1431 21.9233 13.1431 19.1426Z"
                fill="#063622"
                fill-opacity="0.8"
              />
            </svg>

            <span class="ml-2">Explore Slack Integration</span>
          </p>
        </li>
        <li class="group relative flex flex-col items-start cursor-pointer">
          <img
            alt=""
            src="/images/integrations/ck-api.svg"
            decoding="async"
            data-nimg="1"
            class="w-28 mt-4"
            loading="lazy"
            style="color:transparent"
          />
          <h2 class="mt-6 text-base font-semibold text-brand-black">
            <div
              class="absolute -inset-y-6 -inset-x-4 z-0 scale-95 bg-brand-light-sand opacity-0 transition group-hover:scale-100 group-hover:opacity-100 sm:-inset-x-6 sm:rounded-2xl"
            ></div>
            <a href="/schedule-a-demo/"
              ><span class="absolute -inset-y-6 -inset-x-4 z-20 sm:-inset-x-6 sm:rounded-2xl"></span
              ><span class="relative z-10 text-brand-black">Churnkey API</span></a
            >
          </h2>
          <p class="relative z-10 mt-2 text-sm text-brand-brown">
            Churnkey's private APIs can stream custom events into your data warehouses, databases, and data lakes.
          </p>
          <p
            class="relative z-10 mt-6 flex text-sm font-medium text-brand-blue transition group-hover:text-brand-green cursor-pointer"
          >
            <svg width="20" height="20" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="16" cy="16" r="16" fill="#B4FFE0" />
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M9.14307 14.1426C9.14307 11.3812 11.3624 9.14258 14.1431 9.14258C16.9045 9.14258 19.1431 11.3619 19.1431 14.1426C19.1431 16.904 16.9237 19.1426 14.1431 19.1426C11.3816 19.1426 9.14307 16.9233 9.14307 14.1426Z"
                fill="#28A671"
                fill-opacity="0.8"
              />
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M13.1431 19.1426C13.1431 16.3812 15.3624 14.1426 18.1431 14.1426C20.9045 14.1426 23.1431 16.3619 23.1431 19.1426C23.1431 21.904 20.9237 24.1426 18.1431 24.1426C15.3816 24.1426 13.1431 21.9233 13.1431 19.1426Z"
                fill="#063622"
                fill-opacity="0.8"
              />
            </svg>

            <span class="ml-2">Explore Churnkey API With Us</span>
          </p>
        </li>
        <li class="group relative flex flex-col items-start">
          <img
            alt=""
            src="/images/brand/nav-webhooks.svg"
            decoding="async"
            data-nimg="1"
            class="w-14 mt-4"
            loading="lazy"
            style="color:transparent"
          />
          <h2 class="mt-6 text-base font-semibold text-brand-black">
            <div
              class="absolute -inset-y-6 -inset-x-4 z-0 scale-95 bg-brand-light-sand opacity-0 transition group-hover:scale-100 group-hover:opacity-100 sm:-inset-x-6 sm:rounded-2xl"
            ></div>
            <a href="https://docs.churnkey.co/webhooks"
              ><span class="absolute -inset-y-6 -inset-x-4 z-20 sm:-inset-x-6 sm:rounded-2xl"></span
              ><span class="relative z-10 text-brand-black">Churnkey Webhooks</span></a
            >
          </h2>
          <p class="relative z-10 mt-2 text-sm text-brand-brown">
            Sync data in and out in real-time with any data source in your retention stack.
          </p>
          <p
            class="relative z-10 mt-6 flex text-sm font-medium text-brand-blue transition group-hover:text-brand-green"
          >
            <svg width="20" height="20" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="16" cy="16" r="16" fill="#B4FFE0" />
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M9.14307 14.1426C9.14307 11.3812 11.3624 9.14258 14.1431 9.14258C16.9045 9.14258 19.1431 11.3619 19.1431 14.1426C19.1431 16.904 16.9237 19.1426 14.1431 19.1426C11.3816 19.1426 9.14307 16.9233 9.14307 14.1426Z"
                fill="#28A671"
                fill-opacity="0.8"
              />
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M13.1431 19.1426C13.1431 16.3812 15.3624 14.1426 18.1431 14.1426C20.9045 14.1426 23.1431 16.3619 23.1431 19.1426C23.1431 21.904 20.9237 24.1426 18.1431 24.1426C15.3816 24.1426 13.1431 21.9233 13.1431 19.1426Z"
                fill="#063622"
                fill-opacity="0.8"
              />
            </svg>

            <span class="ml-2">Explore Churnkey Webhooks</span>
          </p>
        </li>
      </ul>
    </div>

    <!-- Feature Matrix-->
    <div class="container max-w-screen-xl mt-36 mb-8 md:visible text-center">
      <p class="text-3xl md:text-4xl font-semibold mb-12">
        🧐 Curious? Here's every feature our platform offers...
      </p>
    </div>

    <div class="px-12 mx-auto max-w-screen-2xl container" :class="[showMoreFeatures ? '' : 'max-h-72 overflow-hidden']">
      <div
        v-if="!showMoreFeatures"
        class="absolute h-72 bg-gradient-to-b from-transparent to-white w-11/12 -ml-10 -ml-10"
      ></div>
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
              <span class="ml-3 text-sm font-medium text-brand-brown">Block functionality for paused accounts </span>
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
              <span class="ml-3 text-sm font-medium text-brand-brown">Block functionality for past-due accounts</span>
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
                >Insight AI for qualitative feedback analysis</span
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
                >Support for Braintree, Paddle, Braintree, Chargebee, other integrations with key billing
                providers</span
              >
            </li>
            <li class="flex items-enter py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium"
                ><a class="text-brand-blue" href="https://marketplace.stripe.com/apps/churnkey" target="blacnk"
                  >Native Braintree App</a
                ></span
              >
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

    <section class="mt-32 pb-16">
      <call-to-action></call-to-action>
    </section>
  </div>
</template>

<script>
import CallToAction from '@/components/UI/CallToAction.vue';
import Features from '@/components/UI/Features.vue';
import Testimonial from '@/components/UI/Testimonial.vue';

const meta = {
  title: `Reduce Churn Automatically With Braintree | Churnkey`,
  description:
    'Connect to Braintree and you will unlock boosted revenue, dynamic offers, customer timelines, and more.',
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
