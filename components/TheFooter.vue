<template>
  <footer class="bg-white px-4 pt-0 md:pt-10 pb-16">
    <div class="max-w-7xl mx-auto">
      <div class="">
        <div
          class="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-full mx-auto">
          <div class="ml-4">
            <h4 class="text-xs leading-5 font-semibold text-brand-purple uppercase tracking-widest">
              Product
            </h4>

            <ul class="mt-4 text-sm space-y-2">
              <li>
                <a href="/feature/cancel-flows" class="leading-6 text-gray-700 hover:text-gray-900">
                  Personalized Cancel Flows
                </a>
              </li>
              <li>
                <a href="/feature/dunning" class=" leading-6 text-gray-700 hover:text-gray-900">
                  Failed Payment Recovery
                </a>
              </li>
              <li>
                <a href="/feature/cancellation-insights" class=" leading-6 text-gray-700 hover:text-gray-900">
                  Powerful Metrics
                </a>
              </li>
              <li>
                <a href="/feature/customer-insights-ai" class=" leading-6 text-gray-700 hover:text-gray-900">
                  Insights AI
                </a>
              </li>
              <li>
                <a href="/feature/managed-accounts" class=" leading-6 text-gray-700 hover:text-gray-900">
                  Managed For You
                </a>
              </li>
              <li>
                <a href="/feature/customer-segmentation" class=" leading-6 text-gray-700 hover:text-gray-900">
                  Customer Segmentation
                </a>
              </li>
              <li>
                <a href="/feature/dynamic-offers" class=" leading-6 text-gray-700 hover:text-gray-900">
                  Targeted Offers
                </a>
              </li>
              <li>
                <a href="/feature/subscription-pauses" class=" leading-6 text-gray-700 hover:text-gray-900">
                  Subscription Pauses
                </a>
              </li>
              <li>
                <a href="/feature/session-recordings" class=" leading-6 text-gray-700 hover:text-gray-900">
                  Session Recordings
                </a>
              </li>
              <li>
                <a href="/feature/no-code-editor" class=" leading-6 text-gray-700 hover:text-gray-900">
                  No-Code Editor
                </a>
              </li>
              <li>
                <a href="/feature/webhooks" class=" leading-6 text-gray-700 hover:text-gray-900">
                  Webhooks
                </a>
              </li>
            </ul>
          </div>
          <div class="ml-4">
            <h4 class="text-xs leading-5 font-semibold text-brand-purple uppercase tracking-widest">
              Learn
            </h4>

            <ul class="mt-4 space-y-2 text-sm">
              <li>
                <a @click="scheduleCall" class=" leading-6 text-gray-700 hover:text-gray-900">
                  Get a Demo
                </a>
              </li>
              <li>
                <a href="/blog" class=" leading-6 text-gray-700 hover:text-gray-900">
                  Blog
                </a>
              </li>
              <li>
                <a href="https://docs.churnkey.co" class=" leading-6 text-gray-700 hover:text-gray-900">
                  Docs
                </a>
              </li>
              <li>
                <a href="/white-papers/turn-voluntary-churn-growth-lever-report" class=" leading-6 text-gray-700 hover:text-gray-900">
                  Turn Churn into a Growth Lever
                </a>
              </li>
              <li>
                <a href="/sales-pitch" class=" leading-6 text-gray-700 hover:text-gray-900">
                  Our Pitch
                </a>
              </li>
            </ul>
          </div>
          <div class="ml-4">
            <h4 class="text-xs leading-5 font-semibold text-brand-purple uppercase tracking-widest">
              Company
            </h4>
            <ul class="mt-4 space-y-2 text-sm">
              <li>
                <a href="/team" class=" leading-6 text-gray-700 hover:text-gray-900">
                  About Us
                </a>
              </li>
              <li>
                <a href="/pricing" class=" leading-6 text-gray-700 hover:text-gray-900">
                  Pricing
                </a>
              </li>
              <li>
                <a href="/pricing" class=" leading-6 text-gray-700 hover:text-gray-900">
                  Support
                </a>
              </li>
              <li>
                <a href="/legal/terms" target="_blank" class=" leading-6 text-gray-700 hover:text-gray-900">
                  Terms
                </a>
              </li>
              <li>
                <a
                  href="/legal/privacy-policy"
                  target="_blank"
                  class=" leading-6 text-gray-700 hover:text-gray-900"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/legal/gdpr" target="_blank" class=" leading-6 text-gray-700 hover:text-gray-900">
                  GDPR
                </a>
              </li>
            </ul>
          </div>
          <div class="ml-4">
            <h4 class="text-xs leading-5 font-semibold text-brand-purple uppercase tracking-widest">
              Legal
            </h4>
            <ul class="mt-4 space-y-2 text-sm">
              <li>
                <a href="/team" class=" leading-6 text-gray-700 hover:text-gray-900">
                  About Us
                </a>
              </li>
              <li>
                <a href="/pricing" class=" leading-6 text-gray-700 hover:text-gray-900">
                  Pricing
                </a>
              </li>
              <li>
                <a href="/pricing" class=" leading-6 text-gray-700 hover:text-gray-900">
                  Support
                </a>
              </li>
              <li>
                <a href="/legal/terms" target="_blank" class=" leading-6 text-gray-700 hover:text-gray-900">
                  Terms
                </a>
              </li>
              <li>
                <a
                  href="/legal/privacy-policy"
                  target="_blank"
                  class=" leading-6 text-gray-700 hover:text-gray-900"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/legal/gdpr" target="_blank" class=" leading-6 text-gray-700 hover:text-gray-900">
                  GDPR
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div class="mt-16 pt-4">
        <div class="float-right inline-block flex space-x-4 mr-3">
          <a href="mailto:hey@churnkey.co" class="text-brand-brown hover:text-opacity-75">
            <span class="sr-only">Email</span>
            <font-awesome-icon :icon="['fas', 'envelope']" />
          </a>
          <a href="https://twitter.com/getchurnkey" target="_blank" class="text-brand-brown hover:text-opacity-75">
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
          <!--
          <a href="https://facebook.com/churnkey/" target="_blank" class="text-brand-blue hover:text-opacity-75">
            <span class="sr-only">Facebook</span>
            <font-awesome-icon :icon="['fab', 'facebook']" />
          </a>
          -->
        </div>
        <div class="float-left">
          <img
            :src="require(`~/assets/images/brand/ck-logomark-brown.svg`)"
            class="h-6 w-auto inline-block ml-3"
            alt="Churnkey"
          />
        </div>
        <p class="text-sm leading-6 text-gray-400 text-center">
          &copy; {{ new Date().getFullYear() }} Churnkey, LLC. <span class="hidden md:inline-block">All rights reserved.</span>
        </p>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'TheFooter',
};
</script>
