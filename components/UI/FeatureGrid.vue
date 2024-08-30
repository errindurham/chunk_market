<template>
  <div class="root py-10">
  <div class="container max-w-screen-xl mb-8 md:visible text-center">
      <p class="text-3xl font-semibold text-center text-brand-black">
        Everything your team could be using right now...
      </p>
    </div>

    <div class="relative px-12 mx-auto max-w-sm md:max-w-screen-xl container" :class="[showMoreFeatures ? '' : 'max-h-72 overflow-hidden']">
      <div v-if="!showMoreFeatures" class="absolute h-72 bg-gradient-to-b from-transparent to-white w-full"></div>
      <div class="grid lg:grid-cols-3 md:grid-cols-3 gap-x-6">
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
              <span class="ml-3 text-sm font-medium text-brand-brown">Unlimited email recovery campaigns</span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">SMS recovery campaigns available</span>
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
              <span class="ml-3 text-sm font-medium text-brand-brown">Precision Retries outperform the industry</span>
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
            <h4 class="font-semibold mb-2">Reactivation Campaigns</h4>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">
                Personalization for every customer
              </span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">
                Unlimited reactivation campaigns
              </span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">
                Unlimited reactivation segments
              </span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">
                Enhanced timing logic
              </span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">
                Custom attributes for advanced targeting
              </span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">
                Email infrastructure optimized for max deliverability
              </span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">
                Use cancel reason, customer health, &amp; more...
              </span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">
                One-click reactivation experiences
              </span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">
                Personalization for every customer
              </span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">
                Custom branding
              </span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">
                Hosted payment update flows
              </span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">
                No-code setup, creation, and editing
              </span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">
                Fallbacks for every edge case
              </span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">
                Multi-language support
              </span>
            </li>
          </ul>
        </div>
        <div>
          <ul class="mt-10">
            <h4 class="font-semibold mb-2">Customer Health</h4>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">
                Identify customers most prone to churn
              </span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">
                Dynamic customer base risk scoring
              </span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">
                Predict monthly revenue before it happens
              </span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">
                Analyze customer sentiment over time
              </span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">
               Unlock segmentation via health scores
              </span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">
                Bring your own value metrics to enrich your ML model
              </span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">
                Customer tables sorted by low, medium, high risk
              </span>
            </li>
            <li class="flex items-center py-2">
              <font-awesome-icon :icon="['fas', 'check']" class="w-5 h-5 flex-shrink-0 text-brand-green" />
              <span class="ml-3 text-sm font-medium text-brand-brown">
                Bespoke model trained on your billing data
              </span>
            </li>
          </ul>
        </div>
        <div>
          <ul class="mt-10">
            <h4 class="font-semibold mb-2">Metrics Suite</h4>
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
          <ul class="mt-10">
            <h4 class="font-semibold mb-2">Setup Services</h4>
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
        <div></div>
        <div>
          <ul class="mt-10">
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
    <div class="flex justify-center max-w-screen-xl container" :class="[showMoreFeatures ? 'mt-10' : 'mt-4']">
      <button
        v-if="!showMoreFeatures"
        @click="showMoreFeatures = true"
        class="inline-flex items-center justify-center w-80 px-4 py-2 border border-transparent text-sm font-semibold rounded-lg shadow-sm text-white bg-brand-green hover:bg-brand-black transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-green"
      >
        See all features...
      </button>
      <button
        v-if="showMoreFeatures"
        @click="showMoreFeatures = false"
        class="inline-flex items-center justify-center w-80 px-4 py-2 border border-transparent text-sm font-semibold rounded-lg shadow-sm text-white bg-brand-green hover:bg-brand-black focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-green"
      >
        See less features...
      </button>
    </div>
  </div>
  </template>

<script>
    export default {
    name: 'FeatureGrid',
    data() {
        return {
        showMoreFeatures: false
        };
      } 
    };
</script>
