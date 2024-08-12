<template>
  <footer class="bg-white px-4 pt-0 md:pt-10 pb-16">
    <div class="max-w-7xl mx-auto px-8">
      <div class="">
        <div class="grid grid-cols-1 md:grid-cols-5 gap-4 space-y-6 max-w-full mx-auto">
          <div class="">
            <ul class="mt-4 text-sm space-y-2">
              <li class="leading-6 text-brand-black pb-2">
                <a href="/security" class="text-brand-brown hover:text-gray-900">
                  <img
                    src="~/assets/images/security/soc-2.svg"
                    loading="lazy"
                    class="w-6 mr-2 align-middle inline-block"
                  />
                  SOC-2 Type I
                </a>
              </li>
              <li class="leading-6 text-brand-black">
                <a href="/legal/gdpr" class="text-brand-brown hover:text-gray-900">
                  <img
                    src="~/assets/images/security/gdpr.svg"
                    loading="lazy"
                    class="w-6 mr-2 align-middle inline-block"
                  />
                  GDPR Compliant
                </a>
              </li>
            </ul>
          </div>
          <div class="">
            <h4 class="text-xs leading-5 font-semibold text-brand-purple uppercase tracking-widest">
              Product
            </h4>

            <ul class="mt-4 text-sm space-y-2">
              <li>
                <a href="/feature/cancel-flows" class="leading-6 text-brand-brown hover:text-gray-900">
                  Personalized Cancel Flows
                </a>
              </li>
              <li>
                <a href="/feature/dunning" class=" leading-6 text-brand-brown hover:text-gray-900">
                  Payment Recovery
                </a>
              </li>
              <li>
                <a href="/feature/cancellation-insights" class=" leading-6 text-brand-brown hover:text-gray-900">
                  Powerful Metrics
                </a>
              </li>
              <li>
                <a href="/feature/customer-insights-ai" class=" leading-6 text-brand-brown hover:text-gray-900">
                  Insights AI
                </a>
              </li>
              <li>
                <a href="/feature/managed-accounts" class=" leading-6 text-brand-brown hover:text-gray-900">
                  Managed For You
                </a>
              </li>
              <li>
                <a href="/feature/customer-segmentation" class=" leading-6 text-brand-brown hover:text-gray-900">
                  Customer Segmentation
                </a>
              </li>
              <li>
                <a href="/feature/dynamic-offers" class=" leading-6 text-brand-brown hover:text-gray-900">
                  Targeted Offers
                </a>
              </li>
              <li>
                <a href="/feature/subscription-pauses" class=" leading-6 text-brand-brown hover:text-gray-900">
                  Subscription Pauses
                </a>
              </li>
              <li>
                <a href="/feature/session-recordings" class=" leading-6 text-brand-brown hover:text-gray-900">
                  Session Recordings
                </a>
              </li>
              <li>
                <a href="/feature/no-code-editor" class=" leading-6 text-brand-brown hover:text-gray-900">
                  No-Code Editor
                </a>
              </li>
              <li>
                <a href="/feature/webhooks" class=" leading-6 text-brand-brown hover:text-gray-900">
                  Webhooks
                </a>
              </li>
            </ul>
          </div>
          <div class="">
            <h4 class="text-xs leading-5 font-semibold text-brand-purple uppercase tracking-widest">
              Company
            </h4>
            <ul class="mt-4 space-y-2 text-sm">
              <li>
                <a href="/security" class="leading-6 text-brand-brown hover:text-gray-900">
                  Security
                </a>
              </li>
              <li>
                <a href="/newsletter" class="leading-6 text-brand-brown hover:text-gray-900">
                  Newsletter
                </a>
              </li>
              <li>
                <a href="/team" class=" leading-6 text-brand-brown hover:text-gray-900">
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="https://churnkey.co/careers"
                  target="_blank"
                  class=" leading-6 text-brand-brown hover:text-gray-900"
                >
                  Careers
                </a>
              </li>
              <li>
                <a href="/press" class=" leading-6 text-brand-brown hover:text-gray-900">
                  Press Appearances
                </a>
              </li>
              <li>
                <a href="/pricing" class=" leading-6 text-brand-brown hover:text-gray-900">
                  Pricing
                </a>
              </li>
              <li>
                <span class=" leading-6 cursor-pointer text-brand-brown hover:text-gray-900" @click="openChat">
                  Support
                </span>
              </li>
            </ul>
            <h4 class="text-xs leading-5 mt-8 font-semibold text-brand-purple uppercase tracking-widest">
              Legal
            </h4>
            <ul class="mt-4 space-y-2 text-sm">
              <li>
                <a href="/legal/terms" target="_blank" class=" leading-6 text-brand-brown hover:text-gray-900">
                  Terms
                </a>
              </li>
              <li>
                <a href="/legal/privacy-policy" target="_blank" class=" leading-6 text-brand-brown hover:text-gray-900">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>
          <div class="">
            <h4 class="text-xs leading-5 font-semibold text-brand-purple uppercase tracking-widest">
              Learn
            </h4>
            <ul class="mt-4 space-y-2 text-sm">
              <li>
                <a href="/schedule-a-demo/" class=" leading-6 text-brand-brown hover:text-gray-900">
                  Get a Demo
                </a>
              </li>
              <li>
                <a href="/resources/" class=" leading-6 text-brand-brown hover:text-gray-900">
                  Resources Hub
                </a>
              </li>
              <!-- <li>
                <a href="https://churnkey.co/subscription-heroes/" class=" leading-6 text-brand-brown hover:text-gray-900">
                  Subscription Heroes
                </a>
              </li>
              -->
              <li>
                <a href="/blog/" class=" leading-6 text-brand-brown hover:text-gray-900">
                  Churnkey Blog
                </a>
              </li>
              <li>
                <a href="/reports/state-of-retention-2024/" class=" leading-6 text-brand-brown hover:text-gray-900">
                  State of Retention Report
                </a>
              </li>
              <li>
                <a
                  href="https://docs.churnkey.co"
                  class="leading-6 text-brand-brown hover:text-gray-900"
                  target="blank"
                >
                  Developer Docs
                </a>
              </li>
              <li>
                <a href="/how-it-works/" class="leading-6 text-brand-brown hover:text-gray-900" target="blank">
                  How Churnkey Works
                </a>
              </li>
            </ul>
          </div>
          <div class="">
            <h4 class="text-xs leading-5 font-semibold text-brand-purple uppercase tracking-widest">
              Comparisons
            </h4>
            <ul class="mt-4 space-y-2 text-sm">
              <li>
                <a
                  href="https://churnkey.co/blog/churn-reduction-platforms/"
                  class="leading-6 text-brand-brown hover:text-gray-900"
                  target="blank"
                >
                  Churn Reduction Platforms
                </a>
              </li>
              <li>
                <a href="/comparisons/profitwell-vs-churnkey" class="leading-6 text-brand-brown hover:text-gray-900">
                  ProfitWell Retain Alternative
                </a>
              </li>
              <li>
                <a href="/comparisons/build-vs-buy" class="leading-6 text-brand-brown hover:text-gray-900">
                  Build vs. Buy Alternative
                </a>
              </li>
            </ul>
            <h4 class="text-xs leading-5 mt-8 font-semibold text-brand-purple uppercase tracking-widest">
              Use Cases
            </h4>
            <ul class="mt-4 space-y-2 text-sm">
              <li>
                <a href="/use-case/plg-saas" class=" leading-6 text-brand-brown hover:text-gray-900">
                  Product-Led Growth SaaS
                </a>
              </li>
              <li>
                <a href="/use-case/nonprofit" class=" leading-6 text-brand-brown hover:text-gray-900">
                  Nonprofit Fundraising
                </a>
              </li>
              <li>
                <a href="/use-case/media" class=" leading-6 text-brand-brown hover:text-gray-900">
                  News &amp; Media
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div class="mt-16 pt-4 text-center">
        <div class="float-right inline-block space-x-4 mr-3">
          <a href="mailto:support@churnkey.co" class="text-brand-brown hover:text-opacity-75">
            <span class="sr-only">Email</span>
            <font-awesome-icon :icon="['fas', 'envelope']" />
          </a>
          <a href="https://twitter.com/churnkey" target="_blank" class="text-brand-brown hover:text-opacity-75">
            <span class="sr-only">Twitter</span>
            <font-awesome-icon :icon="['fab', 'twitter']" />
          </a>
          <a
            href="https://www.linkedin.com/company/churnkey/"
            target="_blank"
            class="text-brand-brown hover:text-opacity-75"
          >
            <span class="sr-only">LinkedIn</span>
            <font-awesome-icon :icon="['fab', 'linkedin-in']" />
          </a>
          <a href="https://angel.co/company/churnkey" target="_blank" class="text-brand-brown hover:text-opacity-75">
            <span class="sr-only">AngelList</span>
            <font-awesome-icon :icon="['fab', 'angellist']" />
          </a>
        </div>
        <div class="float-left">
          <img
            :src="require(`~/assets/images/brand/ck-logomark-brown.svg`)"
            class="h-6 w-auto inline-block ml-3"
            alt="Churnkey"
          />
        </div>
        <div class="text-sm leading-6 text-brand-brown text-center hidden md:inline-block">
          &copy; {{ new Date().getFullYear() }} Churnkey, Inc.
          <span class="hidden md:inline-block">All rights reserved.</span>
        </div>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'TheFooter',
  methods: {
    openChat() {
      // open intercom
      if (window.Intercom) {
        window.Intercom('show');
      }
    },
  },
};
</script>
