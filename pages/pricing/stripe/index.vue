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
          <h2 class="font-semibold text-3xl text-brand-black sm:text-4xl lg:text-5xl">
            “This will be a complete game changer for our business. 10/10 recommend.”
          </h2>
        </div>
      </div>
    </div>

    <template>
      <div class="bg-white">
        <div class="mt-16 bg-white lg:mt-20">
          <div class="relative z-0">
            <div class="absolute inset-0 h-5/6 bg-white lg:h-2/3" />
            <div class="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
              <div class="relative lg:grid gap-x-4 md:grid-cols-2 lg:grid-cols-3">
                <div class="">
                  <div class="flex flex-col rounded-3xl border-4 border-brand-sand overflow-hidden mb-4">
                    <div class="flex-1 flex flex-col">
                      <div class="bg-white px-10 py-10">
                        <div>
                          <p class="text-md font-semibold text-brand-brown mb-4">
                            <nuxt-img
                              loading="lazy"
                              placeholder
                              class="w-[40px] align-middle -ml-1 -mr-3 -mt-1 inline-block  border-white border-4 rounded-3xl z-0 hover:scale-125 transition-all"
                              src="/images/pricing/badge-flows.svg"
                            />
                            <nuxt-img
                              loading="lazy"
                              placeholder
                              class="w-[40px] align-middle -mr-2 -mt-1 inline-block  border-white border-4 rounded-3xl z-10 hover:scale-125 transition-all"
                              src="/images/pricing/badge-dunning.svg"
                            />
                          </p>
                          <h3 class="text-left text-3xl font-semibold text-brand-black" id="tier-growth">
                            Starter
                          </h3>
                          <div class="mt-4 flex items-left justify-left text-brand-brown text-lg lg:text-xl">
                            <p>
                              Ideal for teams who want to get retention basics in place quickly. Coverage for every type
                              of churn.
                            </p>
                          </div>
                          <p class="text-2xl py-8">
                            <span class="text-brand-black font-semibold">$250</span>
                            <span class="text-brand-brown font-medium">per month</span>
                          </p>
                          <div class="rounded-lg shadow-md">
                            <a
                              href="https://app.churnkey.co/register"
                              class="block w-full text-center rounded-lg border border-transparent bg-brand-black px-6 py-4 text-lg leading-6 font-semibold text-white hover:bg-blend-darken"
                              aria-describedby="tier-growth"
                            >
                              Start 14-Day Trial
                              <span class="animate-arrow"
                                ><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
                              </span>
                            </a>
                          </div>
                        </div>
                      </div>
                      <div
                        class="border-t-2 border-brand-sand rounded-b-3xl pt-10 pb-8 px-6 bg-brand-light-sand sm:px-10 sm:py-10 sm:pt-8"
                      >
                        <ul class="text-base font-medium text-brand-brown">
                          <h3 class="font-medium mb-2 text-lg text-brand-black">
                            Includes core functionality to improve both voluntary and involuntary churn.
                          </h3>
                          <li class="flex items-center py-2 ">
                            <font-awesome-icon
                              :icon="['fas', 'check']"
                              class="w-5 h-5 flex-shrink-0 text-brand-green"
                            />
                            <span class="ml-3">Single, customizable Cancel Flow</span>
                          </li>
                          <li class="flex items-center py-2">
                            <font-awesome-icon
                              :icon="['fas', 'check']"
                              class="w-5 h-5 flex-shrink-0 text-brand-green"
                            />
                            <span class="ml-3">Seven unique offer types to retain customers</span>
                          </li>
                          <li class="flex items-center py-2">
                            <font-awesome-icon
                              :icon="['fas', 'check']"
                              class="w-5 h-5 flex-shrink-0 text-brand-green"
                            />
                            <span class="ml-3">Up to 50 customer cancel flows sessions per month</span>
                          </li>
                          <li class="flex items-center py-2 ">
                            <font-awesome-icon
                              :icon="['fas', 'check']"
                              class="w-5 h-5 flex-shrink-0 text-brand-green"
                            />
                            <span class="ml-3">Cancellation survey</span>
                          </li>
                          <li class="flex items-center py-2">
                            <font-awesome-icon
                              :icon="['fas', 'check']"
                              class="w-5 h-5 flex-shrink-0 text-brand-green"
                            />
                            <span class="ml-3">Trial extension flows</span>
                          </li>
                          <li class="flex items-center py-2 ">
                            <font-awesome-icon
                              :icon="['fas', 'check']"
                              class="w-5 h-5 flex-shrink-0 text-brand-green"
                            />
                            <span class="ml-3">AI feedback analysis</span>
                          </li>
                          <li class="flex items-center py-2">
                            <font-awesome-icon
                              :icon="['fas', 'check']"
                              class="w-5 h-5 flex-shrink-0 text-brand-green"
                            />
                            <span class="ml-3">Pause Wall</span>
                          </li>
                          <li class="flex items-center py-2 ">
                            <font-awesome-icon
                              :icon="['fas', 'check']"
                              class="w-5 h-5 flex-shrink-0 text-brand-green"
                            />
                            <span class="ml-3">Single Payment Recovery campaign</span>
                          </li>
                          <li class="flex items-center py-2 ">
                            <font-awesome-icon
                              :icon="['fas', 'check']"
                              class="w-5 h-5 flex-shrink-0 text-brand-green"
                            />
                            <span class="ml-3">Up to $2,500 in failed payment recoveries per month </span>
                          </li>
                          <li class="flex items-center py-2">
                            <font-awesome-icon
                              :icon="['fas', 'check']"
                              class="w-5 h-5 flex-shrink-0 text-brand-green"
                            />
                            <span class="ml-3">Basic payment retries</span>
                          </li>
                          <li class="flex items-center py-2 ">
                            <font-awesome-icon
                              :icon="['fas', 'check']"
                              class="w-5 h-5 flex-shrink-0 text-brand-green"
                            />
                            <span class="ml-3">In-email offers</span>
                          </li>
                          <li class="flex items-center py-2 ">
                            <font-awesome-icon
                              :icon="['fas', 'check']"
                              class="w-5 h-5 flex-shrink-0 text-brand-green"
                            />
                            <span class="ml-3">White-label card update experiences</span>
                          </li>
                          <li class="flex items-center py-2 ">
                            <font-awesome-icon
                              :icon="['fas', 'check']"
                              class="w-5 h-5 flex-shrink-0 text-brand-green"
                            />
                            <span class="ml-3">Comprehensive metrics reporting</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="mb-4">
                  <div class="flex flex-col rounded-3xl border-4 border-brand-sand overflow-hidden">
                    <div class="flex-1 flex flex-col">
                      <div class="bg-white px-10 py-10">
                        <div>
                          <p class="text-md font-semibold text-brand-brown mb-4">
                            <nuxt-img
                              loading="lazy"
                              placeholder
                              class="w-[40px] align-middle -ml-1 -mr-3 -mt-1 inline-block border-white border-4 rounded-3xl z-0 hover:scale-125 transition-all"
                              src="/images/pricing/badge-flows.svg"
                            />
                            <nuxt-img
                              loading="lazy"
                              placeholder
                              class="w-[40px] align-middle -mr-3 -mt-1 inline-block  border-white border-4 rounded-3xl z-10 hover:scale-125 transition-all"
                              src="/images/pricing/badge-dunning.svg"
                            />
                            <nuxt-img
                              loading="lazy"
                              placeholder
                              class="w-[40px] align-middle -mr-3 -mt-1 inline-block  border-white border-4 rounded-3xl z-20 hover:scale-125 transition-all"
                              src="/images/brand/nav-timelines.svg"
                            />
                            <nuxt-img
                              loading="lazy"
                              placeholder
                              class="w-[40px] align-middle -mr-3 -mt-1 inline-block  border-white border-4 rounded-3xl z-30 hover:scale-125 transition-all"
                              src="/images/brand/nav-reactivations.svg"
                            />
                            <nuxt-img
                              loading="lazy"
                              placeholder
                              class="w-[40px] align-middle -mr-3 -mt-1 inline-block  border-white border-4 rounded-3xl z-40 hover:scale-125 transition-all"
                              src="/images/brand/nav-customer-health.svg"
                            />
                            <nuxt-img
                              loading="lazy"
                              placeholder
                              class="w-[40px] align-middle -mr-3 -mt-1 inline-block  border-white border-4 rounded-3xl z-40 hover:scale-125 transition-all"
                              src="/images/brand/nav-insights-ai.svg"
                            />
                          </p>
                          <h3 class="text-left text-3xl font-semibold text-brand-black" id="tier-growth">
                            Scale
                          </h3>
                          <div class="mt-4 flex items-left justify-left text-brand-brown text-lg lg:text-xl">
                            <p>
                              Automate retention operations, forecast churn, get the deepest customer insights. All in
                              one place.
                            </p>
                          </div>
                          <p class="text-2xl py-8">
                            <span class="text-brand-black font-semibold">Contact us </span>
                            <span class="text-brand-brown font-medium">for pricing</span>
                          </p>
                          <div class="rounded-lg shadow-md">
                            <div
                              @click="openIntercomScale"
                              class="block w-full text-center rounded-lg border border-transparent bg-brand-blue px-6 py-4 text-lg leading-6 cursor-pointer font-semibold text-white hover:bg-blend-darken"
                            >
                              Request Custom Price
                              <span class="animate-arrow"
                                ><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs"
                              /></span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        class="border-t-2 border-brand-sand rounded-b-3xl pt-10 pb-8 px-6 bg-brand-light-sand sm:px-10 sm:py-10 sm:pt-8"
                      >
                        <ul class="text-base font-medium text-brand-brown">
                          <h3 class="font-medium mb-2 text-lg text-brand-black">
                            Unlocks our full retention platform for maximum personalization and insights.
                          </h3>
                          <li class="flex items-center py-2 ">
                            <font-awesome-icon
                              :icon="['fas', 'check']"
                              class="w-5 h-5 flex-shrink-0 text-brand-green"
                            />
                            <span class="ml-3 font-semibold text-brand-green">Everything in Starter, plus...</span>
                          </li>
                          <li class="flex items-center py-2">
                            <font-awesome-icon
                              :icon="['fas', 'check']"
                              class="w-5 h-5 flex-shrink-0 text-brand-green"
                            />
                            <span class="ml-3">Unlimited Cancel Flow segments</span>
                          </li>
                          <li class="flex items-center py-2 ">
                            <font-awesome-icon
                              :icon="['fas', 'check']"
                              class="w-5 h-5 flex-shrink-0 text-brand-green"
                            />
                            <span class="ml-3">Unlimited Cancel Flow A/B tests</span>
                          </li>
                          <li class="flex items-center py-2">
                            <font-awesome-icon
                              :icon="['fas', 'check']"
                              class="w-5 h-5 flex-shrink-0 text-brand-green"
                            />
                            <span class="ml-3">Unlimited Payment Recovery segments</span>
                          </li>
                          <li class="flex items-center py-2 ">
                            <font-awesome-icon
                              :icon="['fas', 'check']"
                              class="w-5 h-5 flex-shrink-0 text-brand-green"
                            />
                            <span class="ml-3">Dunning exclusion lists</span>
                          </li>
                          <li class="flex items-center py-2">
                            <font-awesome-icon
                              :icon="['fas', 'check']"
                              class="w-5 h-5 flex-shrink-0 text-brand-green"
                            />
                            <span class="ml-3">Failed Payment Wall</span>
                          </li>
                          <li class="flex items-center py-2 ">
                            <font-awesome-icon
                              :icon="['fas', 'check']"
                              class="w-5 h-5 flex-shrink-0 text-brand-green"
                            />
                            <span class="ml-3">Precision Payment Retries</span>
                          </li>
                          <li class="flex items-center py-2">
                            <font-awesome-icon
                              :icon="['fas', 'check']"
                              class="w-5 h-5 flex-shrink-0 text-brand-green"
                            />
                            <span class="ml-3">Segmented Reactivation campaigns</span>
                          </li>
                          <li class="flex items-center py-2 ">
                            <font-awesome-icon
                              :icon="['fas', 'check']"
                              class="w-5 h-5 flex-shrink-0 text-brand-green"
                            />
                            <span class="ml-3">Customer Health AI platform</span>
                          </li>
                          <li class="flex items-center py-2">
                            <font-awesome-icon
                              :icon="['fas', 'check']"
                              class="w-5 h-5 flex-shrink-0 text-brand-green"
                            />
                            <span class="ml-3">Enriched customer profiles</span>
                          </li>
                          <li class="flex items-center py-2 ">
                            <font-awesome-icon
                              :icon="['fas', 'check']"
                              class="w-5 h-5 flex-shrink-0 text-brand-green"
                            />
                            <span class="ml-3">Customer base sentiment analysis</span>
                          </li>
                          <li class="flex items-center py-2 ">
                            <font-awesome-icon
                              :icon="['fas', 'check']"
                              class="w-5 h-5 flex-shrink-0 text-brand-green"
                            />
                            <span class="ml-3">AI customer feedback analytics</span>
                          </li>
                          <li class="flex items-center py-2 ">
                            <font-awesome-icon
                              :icon="['fas', 'check']"
                              class="w-5 h-5 flex-shrink-0 text-brand-green"
                            />
                            <span class="ml-3">Deeper revenue and churn analytics</span>
                          </li>
                          <li class="flex items-center py-2 ">
                            <font-awesome-icon
                              :icon="['fas', 'check']"
                              class="w-5 h-5 flex-shrink-0 text-brand-green"
                            />
                            <span class="ml-3">Automatic localization</span>
                          </li>
                          <li class="flex items-center py-2 ">
                            <font-awesome-icon
                              :icon="['fas', 'check']"
                              class="w-5 h-5 flex-shrink-0 text-brand-green"
                            />
                            <span class="ml-3">Proactive Optimization</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="">
                  <div class="flex flex-col rounded-3xl border-4 border-brand-sand overflow-hidden">
                    <div class="flex-1 flex flex-col">
                      <div class="bg-white px-10 py-10">
                        <div>
                          <p class="text-md font-semibold text-brand-brown mb-4">
                            <nuxt-img
                              loading="lazy"
                              placeholder
                              class="w-[40px] align-middle -ml-1 -mr-3 -mt-1 inline-block border-white border-4 rounded-3xl z-0 hover:scale-125 transition-all"
                              src="/images/pricing/badge-flows.svg"
                            />
                            <nuxt-img
                              loading="lazy"
                              placeholder
                              class="w-[40px] align-middle -mr-3 -mt-1 inline-block  border-white border-4 rounded-3xl z-10 hover:scale-125 transition-all"
                              src="/images/pricing/badge-dunning.svg"
                            />
                            <nuxt-img
                              loading="lazy"
                              placeholder
                              class="w-[40px] align-middle -mr-3 -mt-1 inline-block  border-white border-4 rounded-3xl z-20 hover:scale-125 transition-all"
                              src="/images/brand/nav-timelines.svg"
                            />
                            <nuxt-img
                              loading="lazy"
                              placeholder
                              class="w-[40px] align-middle -mr-3 -mt-1 inline-block  border-white border-4 rounded-3xl z-30 hover:scale-125 transition-all"
                              src="~/assets/images/brand/nav-reactivations.svg"
                            />
                            <nuxt-img
                              loading="lazy"
                              placeholder
                              class="w-[40px] align-middle -mr-3 -mt-1 inline-block  border-white border-4 rounded-3xl z-50 hover:scale-125 transition-all"
                              src="/images/brand/nav-customer-health.svg"
                            />
                            <nuxt-img
                              loading="lazy"
                              placeholder
                              class="w-[40px] align-middle -mr-3 -mt-1 inline-block  border-white border-4 rounded-3xl z-40 hover:scale-125 transition-all"
                              src="/images/brand/nav-insights-ai.svg"
                            />
                            <nuxt-img
                              loading="lazy"
                              placeholder
                              class="w-[40px] align-middle -mr-3 -mt-1 inline-block  border-white border-4 rounded-3xl z-40 hover:scale-125 transition-all"
                              src="/images/brand/nav-managed.svg"
                            />
                            <nuxt-img
                              loading="lazy"
                              placeholder
                              class="w-[40px] align-middle -mr-3 -mt-1 inline-block  border-white border-4 rounded-3xl z-50 hover:scale-125 transition-all"
                              src="/images/brand/nav-insight-ai.svg"
                            />
                            <nuxt-img
                              loading="lazy"
                              placeholder
                              class="w-[40px] align-middle -mr-3 -mt-1 inline-block  border-white border-4 rounded-3xl z-60 hover:scale-125 transition-all"
                              src="/images/brand/nav-webhooks.svg"
                            />
                          </p>
                          <h3 class="text-left text-3xl font-semibold text-brand-black" id="tier-growth">
                            Enterprise
                          </h3>
                          <div class="mt-4 flex items-left justify-left text-brand-brown text-lg lg:text-xl">
                            <p>
                              All the functionality your team needs. Everything managed for you, including
                              implementation.
                            </p>
                          </div>
                          <p class="text-2xl py-8">
                            <span class="text-brand-black font-semibold">Contact us </span>
                            <span class="text-brand-brown font-medium">for pricing</span>
                          </p>
                          <div class="rounded-lg shadow-md">
                            <div
                              @click="openIntercomEnterprise"
                              class="block w-full text-center rounded-lg border border-transparent bg-brand-blue px-6 py-4 text-lg leading-6 cursor-pointer font-semibold text-white hover:bg-blend-darken"
                            >
                              Request Custom Price
                              <span class="animate-arrow"
                                ><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs"
                              /></span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        class="border-t-2 border-brand-sand rounded-b-3xl pt-10 pb-8 px-6 bg-brand-light-sand sm:px-10 sm:py-10 sm:pt-8"
                      >
                        <ul class="text-base font-medium text-brand-brown">
                          <h3 class="font-medium mb-2 text-lg text-brand-black">
                            Designed for the largest organizations with the most advanced requirements.
                          </h3>
                          <li class="flex items-center py-2 ">
                            <font-awesome-icon
                              :icon="['fas', 'check']"
                              class="w-5 h-5 flex-shrink-0 text-brand-green"
                            />
                            <span class="ml-3 font-semibold text-brand-green">Everything in Scale, plus...</span>
                          </li>
                          <li class="flex items-center py-2">
                            <font-awesome-icon
                              :icon="['fas', 'check']"
                              class="w-5 h-5 flex-shrink-0 text-brand-green"
                            />
                            <span class="ml-3">Unlimited team member seats</span>
                          </li>
                          <li class="flex items-center py-2">
                            <font-awesome-icon
                              :icon="['fas', 'check']"
                              class="w-5 h-5 flex-shrink-0 text-brand-green"
                            />
                            <span class="ml-3">Custom integration support</span>
                          </li>
                          <li class="flex items-center py-2 ">
                            <font-awesome-icon
                              :icon="['fas', 'check']"
                              class="w-5 h-5 flex-shrink-0 text-brand-green"
                            />
                            <span class="ml-3">Private Slack channel access</span>
                          </li>
                          <li class="flex items-center py-2">
                            <font-awesome-icon
                              :icon="['fas', 'check']"
                              class="w-5 h-5 flex-shrink-0 text-brand-green"
                            />
                            <span class="ml-3">Exclusive Data API access</span>
                          </li>
                          <li class="flex items-center py-2 ">
                            <font-awesome-icon
                              :icon="['fas', 'check']"
                              class="w-5 h-5 flex-shrink-0 text-brand-green"
                            />
                            <span class="ml-3">Enhanced security measures</span>
                          </li>
                          <li class="flex items-center py-2">
                            <font-awesome-icon
                              :icon="['fas', 'check']"
                              class="w-5 h-5 flex-shrink-0 text-brand-green"
                            />
                            <span class="ml-3">Managed Account services</span>
                          </li>
                          <li class="flex items-center py-2 ">
                            <font-awesome-icon
                              :icon="['fas', 'check']"
                              class="w-5 h-5 flex-shrink-0 text-brand-green"
                            />
                            <span class="ml-3">Quarterly strategy &amp; review meetings</span>
                          </li>
                          <li class="flex items-center py-2">
                            <font-awesome-icon
                              :icon="['fas', 'check']"
                              class="w-5 h-5 flex-shrink-0 text-brand-green"
                            />
                            <span class="ml-3">Ongoing 10x ROI guarantee</span>
                          </li>
                          <li class="flex items-center py-2 ">
                            <font-awesome-icon
                              :icon="['fas', 'check']"
                              class="w-5 h-5 flex-shrink-0 text-brand-green"
                            />
                            <span class="ml-3">Custom SLA</span>
                          </li>

                          <li class="flex items-center py-2">
                            <font-awesome-icon
                              :icon="['fas', 'check']"
                              class="w-5 h-5 flex-shrink-0 text-brand-green"
                            />
                            <span class="ml-3">Dedicated success contact</span>
                          </li>
                          <li class="flex items-center py-2 ">
                            <font-awesome-icon
                              :icon="['fas', 'check']"
                              class="w-5 h-5 flex-shrink-0 text-brand-green"
                            />
                            <span class="ml-3">First access to new products</span>
                          </li>
                          <li class="flex items-center py-2 ">
                            <font-awesome-icon
                              :icon="['fas', 'check']"
                              class="w-5 h-5 flex-shrink-0 text-brand-green"
                            />
                            <span class="ml-3">Enhanced team access controls</span>
                          </li>
                          <li class="flex items-center py-2 ">
                            <font-awesome-icon
                              :icon="['fas', 'check']"
                              class="w-5 h-5 flex-shrink-0 text-brand-green"
                            />
                            <span class="ml-3">Go-live assistance</span>
                          </li>
                          <li class="flex items-center py-2 ">
                            <font-awesome-icon
                              :icon="['fas', 'check']"
                              class="w-5 h-5 flex-shrink-0 text-brand-green"
                            />
                            <span class="ml-3">Ongoing technical consultation</span>
                          </li>
                          <!--
                          <li class="flex items-center py-2 ">
                            <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
                            <span class="ml-3">Proactive Support</span>
                          </li>
                          <li class="flex items-center py-2 ">
                            <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
                            <span class="ml-3">Single, customizable Cancel Flow</span>
                          </li>
                          <li class="flex items-center py-2">
                            <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
                            <span class="ml-3">Seven unique offer types to retain customers</span>
                          </li>
                        --></ul>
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

    <!-- Testimonial -->
    <section class="">
      <Testimonial image="/images/people/scott-headshot.jpg">
        The customer experience is unparalleled. Churnkey takes the time to understand our business, and the team goes
        out of its way to monitor our retention and offer recommendations whenever they see an opportunity to improve
        cancel flows or failed payment recovery.

        <template v-slot:author>
          Scott Meadows
        </template>
        <template v-slot:title>
          CEO, FastTranscripts.com
        </template>
      </Testimonial>
    </section>

    <logo-divider />

    <FeatureGrid />

    <logo-divider />

    <!-- Question -->
    <div class="container max-w-screen-xl text-center">
      <h2 class="text-3xl font-semibold text-center text-brand-black mb-4">
        What do our customers say after using Churnkey?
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
          <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" /> </span>
        </a>
      </div>
    </div>
    <!-- Images Section -->
    <div class="mt-8">
      <div
        class="flex justify-center gap-0 py-4 font-semibold overflow-hidden text-lg"
        onclick="location.href='/case-studies';"
      >
        <div
          class="relative w-80 h-fit flex-none overflow-hidden rounded-xl bg-brand-yellow rounded-2xl p-8 rotate-2 hover:rotate-0 text-brand-black hover:scale-105 cursor-pointer transition-all"
        >
          "The results are immediate. We've been able to reliably reduce the number of users churning on our product.The
          product is constantly improving and the technical support is excellent."
        </div>

        <div
          class="relative w-80 h-fit flex-none -rotate-6 bg-brand-purple text-white rounded-2xl p-8 hover:scale-105 hover:rotate-0 cursor-pointer transition-all"
        >
          "I can confidently say that it has been an absolute game-changer for my business. With a jaw-dropping 1600%
          ROI from our subscription, Churnkey has exceeded our expectations and truly delivered on their promises."
        </div>
        <div
          class="relative w-80 mt-12 h-fit flex-none bg-[#2888A6] rotate-6 text-white rounded-2xl p-8 hover:scale-105 hover:rotate-0 cursor-pointer transition-all"
        >
          "Churnkey allows us to help our customers while giving me the headspace to focus on product, community, and
          growth."
        </div>
        <div
          class="relative w-80 h-fit flex-none bg-[#FFCD9C] -rotate-2 rounded-2xl p-8 hover:scale-105 hover:rotate-0 cursor-pointer transition-all"
        >
          "Churnkey’s retention platform is in a league of its own. Cancel flows and dunning are easy to setup,
          extremely effective for reducing churn, and constantly being improved to stay on the cutting edge of retention
          strategy."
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
      <h2 class="text-3xl text-brand-black font-semibold mb-4 text-center">Got questions?</h2>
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
              We take into account factors such as your ARPA, cancellation volume, and more to ensure that we're
              delivering at least 5x ROI for you. Many customers experience ROI in the 10-20x range. If you're the rare
              account not seeing at least 5x ROI, we will adjust your pricing.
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
import FeatureGrid from '@/components/UI/FeatureGrid.vue';

const meta = {
  title: `Pricing | Churnkey`,
  description: `With Churnkey, supercharge customer retention and optimize your company’s growth.`,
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
    FeatureGrid,
  },
  data() {
    return {
      showMoreFeatures: false,
    };
  },
  methods: {
    openIntercomScale() {
      window.Intercom('show');
      window.Intercom('showNewMessage', 'Tell me about custom pricing for Scale...');
    },
    openIntercomEnterprise() {
      window.Intercom('show');
      window.Intercom('showNewMessage', 'Tell me about custom pricing for Enterprise...');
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
