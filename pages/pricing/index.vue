<template>
  <div>
    <div class="pt-14">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <nuxt-img
                            loading="lazy"
                            placeholder
                            class="align-middle inline mb-10 hover:rotate-6 text-brand-black hover:scale-125 transition-all"
                            src="/images/pricing/roi.svg"
                          />
          <h2 class="font-bold text-3xl text-brand-black sm:text-4xl lg:text-5xl">
            “This will be a complete game changer for our business. 10/10 recommend.”
          </h2>
          <p class="mt-6 text-lg md:text-2xl font-medium text-brand-brown max-w-3xl mx-auto">
            We provide public prices as a starting point, but we’re committed to crafting tailor-made pricing models for each customer to <span class="text-brand-black font-semibold">guarantee a positive ROI</span>.
          </p>
          <div class="rounded-lg shadow-md inline-block mx-auto my-6">
              <a
                href="#"
                id="openIntercom"
                class="inline-block text-center rounded-lg border border-transparent bg-brand-blue px-6 py-3 text-base font-semibold text-white"
                aria-describedby="tier-scale"
              >
                Get Your Custom Price
                <span class="animate-arrow"
                  ><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
                </span>
              </a>
        </div>
        </div>
      </div>
    </div>

    <script>
      document.getElementById('openIntercom').addEventListener('click', function(event) {
        event.preventDefault();
        console.log(Intercom)
        
        // Open the Intercom messenger
        Intercom('show');
        
        // Prefill the Intercom messenger with text
        Intercom('showNewMessage', 'Tell me about custom pricing...');
      });
    </script>


    <template>
      <div class="bg-white">
        <div class="mt-16 bg-white lg:mt-20">
          <div class="relative z-0">
            <div class="absolute inset-0 h-5/6 bg-white lg:h-2/3" />
            <div class="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
              <div class="relative lg:grid lg:grid-cols-7">
                <div
                  class="mb-10 max-w-lg mx-auto lg:mb-0 lg:max-w-none lg:mx-0 lg:col-start-3 lg:col-end-6 lg:row-start-1 lg:row-end-4"
                >
                  <div class="relative z-10 rounded-3xl ">
                    <div
                      class="pointer-events-none absolute inset-0 rounded-3xl border-4 border-brand-yellow"
                      aria-hidden="true"
                    />
                    <div class="absolute inset-x-0 top-0 transform translate-y-px">
                      <div class="flex justify-center transform -translate-y-1/2">
                        <span
                          class="inline-flex rounded-2xl bg-brand-yellow px-8 py-2 text-sm font-semibold text-white uppercase tracking-widest text-[#2E2308] font-bold"
                        >
                          Most popular &amp; effective</span
                        >
                      </div>
                    </div>
                    <div class="bg-white rounded-t-lg px-12 pt-12 pb-10">
                      <div>
                        <p class="text-md font-semibold text-brand-black mb-4">
                          <nuxt-img
                            loading="lazy"
                            placeholder
                            class="w-[55px] align-middle mr-2 -ml-1 -mt-1 inline"
                            src="/images/pricing/badge-full.svg"
                          />
                          The 100% Solution
                        </p>
                        <h3 class="text-left text-3xl font-semibold text-brand-black" id="tier-growth">
                          Full Retention Automation
                        </h3>
                        <div class="mt-4 flex items-left justify-left text-brand-brown text-lg">
                          <p>
                            Why take half measures? You should be focused on product and growth. Let us handle all sides
                            of retention for you.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div
                      class="border-t-2 border-brand-sand rounded-b-3xl pt-10 pb-8 px-6 bg-brand-light-sand sm:px-10 sm:py-10 sm:pt-8"
                    >
                      <p class="text-brand-purple font-semibold text-xl">Starts at</p>
                      <p class="text-2xl">
                        <span class="text-brand-black font-semibold">$399+</span>
                        <span class="text-brand-brown font-medium">per month</span>
                      </p>
                      <div class="mt-8">
                        <div class="rounded-lg shadow-md">
                          <a
                            href="https://app.churnkey.co/register"
                            class="block w-full text-center rounded-lg border border-transparent bg-brand-blue px-6 py-4 text-md leading-6 font-semibold text-white hover:bg-blend-darken"
                            aria-describedby="tier-growth"
                          >
                            Start with Full Retention Automation
                            <span class="animate-arrow"
                              ><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
                            </span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  class="mx-auto max-w-md lg:mx-0 lg:max-w-none lg:col-start-1 lg:col-end-3 lg:row-start-2 lg:row-end-3 rounded-3xl"
                >
                  <div
                    class="flex flex-col rounded-3xl border-4 lg:border-r-0 border-brand-sand overflow-hidden lg:rounded-none lg:rounded-l-3xl"
                  >
                    <div class="flex-1 flex flex-col">
                      <div class="bg-white px-10 py-10">
                        <div>
                          <p class="text-md font-semibold text-brand-brown mb-4">
                            <nuxt-img
                              loading="lazy"
                              placeholder
                              class="w-[32px] align-middle mr-2 -mt-1 inline"
                              src="/images/pricing/badge-flows.svg"
                            />
                            The 80% Solution
                          </p>
                          <h3 class="text-left text-2xl font-semibold text-brand-black" id="tier-growth">
                            Personalized Cancel Flows
                          </h3>
                          <div class="mt-4 flex items-left justify-left text-brand-brown text-md">
                            <p>
                              Lower cancellations automatically, make customers happier, drive more revenue. The best
                              cancel flow in the business.
                            </p>
                          </div>
                        </div>
                      </div>
                      <div class="flex-1 flex flex-col justify-between px-10 pb-10 pt-0">
                        <p class="text-brand-purple font-semibold text-xl">Starts at</p>
                        <p class="text-2xl">
                          <span class="text-brand-black font-semibold">$299+</span>
                          <span class="text-brand-brown font-medium">per month</span>
                        </p>
                        <div class="mt-6">
                          <div class="rounded-lg shadow-md">
                            <a
                              href="https://app.churnkey.co/register"
                              class="block w-full text-center rounded-lg border border-transparent bg-brand-purple px-6 py-3 text-base font-semibold text-white"
                              aria-describedby="tier-hobby"
                            >
                              Start Free Trial
                              <span class="animate-arrow"
                                ><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
                              </span>
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  class="mt-10 mx-auto max-w-md lg:m-0 lg:max-w-none lg:col-start-6 lg:col-end-8 lg:row-start-2 lg:row-end-3"
                >
                  <div
                    class="flex flex-col rounded-3xl border-4 lg:border-l-0 border-brand-sand overflow-hidden lg:rounded-none lg:rounded-r-3xl"
                  >
                    <div class="flex-1 flex flex-col">
                      <div class="bg-white px-10 py-10">
                        <div>
                          <p class="text-md font-semibold text-brand-brown mb-4">
                            <nuxt-img
                              loading="lazy"
                              placeholder
                              class="w-[32px] align-middle mr-2 -mt-1 inline"
                              src="/images/pricing/badge-dunning.svg"
                            />
                            The 20% Solution
                          </p>
                          <h3 class="text-left text-2xl font-semibold text-brand-black" id="tier-growth">
                            Modern Payment Recovery
                          </h3>
                          <div class="mt-4 flex items-left justify-left text-brand-brown text-md">
                            <p>
                              Get paid before it's too late, without having to become a payment recovery expert. Ready
                              to go in minutes.
                            </p>
                          </div>
                        </div>
                      </div>
                      <div class="flex-1 flex flex-col justify-between px-10 pb-10 pt-0">
                        <p class="text-brand-purple font-semibold text-xl">Starts at</p>
                        <p class="text-2xl">
                          <span class="text-brand-black font-semibold">$99+</span>
                          <span class="text-brand-brown font-medium">per month</span>
                        </p>
                        <div class="mt-6">
                          <div class="rounded-lg shadow-md">
                            <a
                              href="https://app.churnkey.co/register?for=dunning"
                              class="block w-full text-center rounded-lg border border-transparent bg-brand-purple px-6 py-3 text-base font-semibold text-white"
                              aria-describedby="tier-scale"
                            >
                              Start Free Trial
                              <span class="animate-arrow"
                                ><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
                              </span>
                            </a>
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

    <template>
      <div class="px-4 sm:px-6 lg:px-12 my-12">
        <div class="relative max-w-screen-2xl mx-auto rounded-3xl">
          <div class="absolute inset-0 rounded-3xl overflow-hidden">
            <img
              class="w-100 md:w-1/2 lg:w-3/5 float-right rounded-3xl md:opacity-100 opacity-0 lg:-mt-16"
              src="~/static/images/pricing/white-glove-bg.png"
              alt=""
            />
            <div class="absolute inset-0 bg-[#F8E7FF] rounded-3xl mix-blend-multiply" aria-hidden="true" />
          </div>
          <div class="relative max-w-7xl px-12 py-16">
            <p class="text-md font-semibold text-brand-purple mb-4">
                <nuxt-img
                  loading="lazy"
                  placeholder
                  class="w-[32px] align-middle mr-2 -mt-1 inline"
                  src="/images/brand/nav-managed.svg"
                    />
                  Done For You
            </p>
            <h1 class="text-3xl font-bold tracking-tight text-[#8D00C1]">Also available: Managed Accounts</h1>
            <p class="mt-6 max-w-3xl md:w-2/5 text-lg text-brand-black">
              Companies who use our managed service boost 38% more revenue than self-serve accounts. Get full access to the Churnkey retention automation platform, direct access to our team of retention experts, all while having us handle installation, setup, and optimization over time. <span class="font-semibold text-brand-black">Starting at $999 per month</span>.
            </p>
            <div class="mt-8">
              <a
                href="/schedule-a-demo"
                class="cursor-pointer inline-block text-center rounded-lg border border-transparent bg-brand-blue px-16 py-3 text-base font-semibold text-white"
              >
                Let's Talk
                <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" /> </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </template>

        <!-- Testimonial -->
        <section class="">
      <Testimonial image="/images/people/scott-headshot.jpg">
        The customer experience is unparalleled. Churnkey takes the time to understand our business, and the team goes out of its way to monitor our retention and offer recommendations whenever they see an opportunity to improve cancel flows or failed payment recovery.

        <template v-slot:author>
          Scott Meadows
        </template>
        <template v-slot:title>
          CEO, FastTranscripts.com
        </template>
      </Testimonial>
    </section>

    <logo-divider />

    <div class="container max-w-screen-xl mb-8 md:visible text-center">
      <p class="text-3xl font-semibold text-center text-brand-black">
        Everything your team could be using right now...
      </p>
    </div>

    <div class="px-12 mx-auto max-w-screen-2xl container" :class="[showMoreFeatures ? '' : 'max-h-72 overflow-hidden']">
      <div
        v-if="!showMoreFeatures"
        class="absolute h-72 bg-gradient-to-b from-transparent to-white w-11/12 -ml-10"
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
                >Support for Stripe, Paddle, Braintree, Chargebee, other integrations with key billing providers</span
              >
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium"
                ><a class="text-brand-blue" href="https://marketplace.stripe.com/apps/churnkey" target="blank"
                  >Native Stripe App</a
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


    <logo-divider />


    <!-- Question -->
    <div class="container max-w-screen-xl text-center">
      <h2 class="text-3xl font-semibold text-center text-brand-black mb-4">
        What do our customers think after using Churnkey?
      </h2>
      <p class="text-2xl font-medium text-brand-brown">
        “We couldn't be more pleased with the outcome!”
        </p>
        <div class="rounded-lg shadow-md inline-block mx-auto my-6">
              <a
                href="/case-studies"
                class="inline-block text-center rounded-lg border border-transparent bg-brand-blue px-6 py-3 text-base font-semibold text-white"
                aria-describedby="tier-scale"
              >
                Read Customer Stories
                <span class="animate-arrow"
                  ><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
                </span>
              </a>
        </div>
    </div>
    <!-- Test Images Section -->
    <div class="mt-8">
      <div class="flex justify-center gap-0 py-4 font-semibold text-lg" onclick="location.href='/case-studies';">
          <div class="relative w-80 h-fit flex-none overflow-hidden rounded-xl bg-brand-yellow rounded-2xl p-8 rotate-2 hover:rotate-0 text-brand-black hover:scale-105 cursor-pointer transition-all">
            "The results are immediate. We've been able to reliably reduce the number of users churning on our product.The product is constantly improving and the technical support is excellent."
          </div>
          
          <div class="relative w-80 h-fit flex-none -rotate-6 bg-brand-purple text-white rounded-2xl p-8 hover:scale-105 hover:rotate-0 cursor-pointer transition-all">
            "I can confidently say that it has been an absolute game-changer for my business. With a jaw-dropping 1600% ROI from our subscription, Churnkey has exceeded our expectations and truly delivered on their promises."
          </div>
          <div class="relative w-80 mt-12 h-fit flex-none bg-[#2888A6] rotate-6 text-white rounded-2xl p-8 hover:scale-105 hover:rotate-0 cursor-pointer transition-all">
            "Churnkey allows us to help our customers while giving me the headspace to focus on product, community, and growth."
          </div>
          <div class="relative w-80 h-fit flex-none bg-[#FFCD9C] -rotate-2 rounded-2xl p-8 hover:scale-105 hover:rotate-0 cursor-pointer transition-all">
            "Churnkey’s retention platform is in a league of its own. Cancel flows and dunning are easy to setup, extremely effective for reducing churn, and constantly being improved to stay on the cutting edge of retention strategy."
          </div>
      </div>
    </div>


    <!-- Testimonial --> 
    <section class="py-0">
      <div class="bg-white py-1 rounded-none md:rounded-2xl container max-w-5xl">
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
      <h2 class="text-3xl text-brand-black font-bold mb-4 text-center">Got questions?</h2>
      <div class="mt-6">
        <div class="md:grid grid-cols-2 gap-8 gap-y-8 space-y-8 md:space-y-0">
          <div class="my-2">
            <p class="text-lg font-semibold text-brand-black">
              What payment providers do you support?
            </p>

            <div class="text-base mt-4 text-brand-brown ">
              Stripe, Chargebee, Paddle, and Braintree. We're always adding more. Chat with us if you'd like to
              prioritize an integration.
            </div>
          </div>
          <div class="my-2">
            <p class="text-lg font-semibold text-brand-black">
              Can I cancel at any time?
            </p>

            <div class="text-base mt-4 text-brand-brown ">
              Correct. We don't lock you into a contract. You're in full control if you don't believe you're getting
              your money's worth.
            </div>
          </div>
          <div class="my-2">
            <p class="text-lg font-semibold text-brand-black">
              Will you help me set it up?
            </p>

            <div class="text-base mt-4 text-brand-brown ">
              Absolutely. We're quick to answer questions, and we'll even set up a call to walk you through the install.
              Many of our customers like us to be "on call" while they implement, even though a number of our customers
              have implemented Churnkey within 15-25 minutes.
            </div>
          </div>
          <div class="my-2">
            <p class="text-lg font-semibold text-brand-black">
              Can I talk with you about Churnkey now?
            </p>
            <div class="text-base mt-4 text-brand-brown ">
              Of course. Chat with us using the black button in the bottom right of this page.
            </div>
          </div>
          <div class="my-2">
            <p class="text-lg font-semibold text-brand-black">
              What does it take to implement?
            </p>
            <div class="text-base mt-4 text-brand-brown ">
              You can set Churnkey up in as little as 15 minutes (we've seen it happen). If you get fancier with
              segmentation or test environments, that adds a bit of overhead.
              <a class="text-brand-blue" href="https://docs.churnkey.co/installing-churnkey"
                >Check out our documentation</a
              >.
            </div>
          </div>
          <div class="my-2">
            <p class="text-lg font-semibold text-brand-black">
              How do you calculate pricing?
            </p>
            <div class="text-base mt-4 text-brand-brown ">
              We take into account factors such as your ARPA, cancellation volume, and more to ensure that we're delivering at least 5x ROI for you. Many customers experience ROI in the 10-20x range. If you're the rare account not seeing at least 5x ROI, we will adjust your pricing.  
            </div>
          </div>
        </div>
      </div>
    </div>
    <logo-divider />
  </div>
</template>



<script>
import { format } from 'd3';
import Testimonial from '@/components/UI/Testimonial.vue';
import LogoDivider from '@/components/UI/LogoDivider.vue';


const meta = {
  title: `Pricing | Churnkey`,
  description: `With the Churnkey platform, you'll supercharge all aspects of customer retention and optimize your company’s growth. You'll keep more customers with personalized cancel flows, recover more failed payments, and you'll expand customer-driven product development.`,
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
    LogoDivider,
  },
  data() {
    return {
      showMoreFeatures: false,
    };
  },
  methods: {
    scheduleCall() {
      // eslint-disable-next-line no-undef
      SavvyCal('open', { link: 'churnkey-team/product-demo', metadata: { page: window.location.pathname }, theme: 'os' });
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
