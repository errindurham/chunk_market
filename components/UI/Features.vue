<template>
  <div class="md:grid grid-cols-2 gap-x-8 gap-y-2 text-left mx-6 font-medium">

    <div class="">
      <nuxt-link to="/feature/payment-recovery/" class="z-50 flex justify-left group">
        <img :src="require(`~/assets/images/brand/nav-recovery.svg`)" />
        <div class="w-56 ml-4">
            <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Payment Recovery</h4>
            <p class="text-brand-brown group-hover:text-brand-blue">Stop failed payments</p>
        </div>
      </nuxt-link>
      <div class="mt-4">
        <div class="text-xs block bg-brand-light-sand px-2 py-1 ml-11 rounded-md">
          <nuxt-link to="/feature/payment-recovery/dunning-campaigns/">
            <p class="text-brand-black hover:text-brand-blue"><span class="font-semibold">Campaigns</span>&nbsp;&nbsp;&bull;&nbsp;&nbsp;Omnichannel outreach</p>
          </nuxt-link>
        </div>
        <div class="text-xs block bg-brand-light-sand p-2 mt-1 ml-11 rounded-md">
          <nuxt-link to="/feature/payment-recovery/payment-retries/">
            <p class="text-brand-black hover:text-brand-blue"><span class="font-semibold">Precision Retries</span>&nbsp;&nbsp;&bull;&nbsp;&nbsp;Optimal recovery</p>
          </nuxt-link>
        </div>
      </div>
    </div>

    <div>
    <nuxt-link to="/feature/cancel-flows" class="mb-8 flex justify-left group">
      <img :src="require(`~/assets/images/brand/nav-cancel-flows.svg`)" />
      <div class="w-56 ml-4">
        <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Cancel Flows</h4>
        <p class="text-brand-brown group-hover:text-brand-blue">Personalized churn reduction</p>
      </div>
    </nuxt-link>

    <nuxt-link to="/feature/reactivations" class="mb-8 flex justify-left  group">
      <img :src="require(`~/assets/images/brand/nav-reactivations.svg`)" class="w-8"/>
      <div class="w-56 ml-4">
        <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Reactivations</h4>
        <p class="text-brand-brown group-hover:text-brand-blue">Win back former customers</p>
      </div>
    </nuxt-link>
  </div>



  <div>
    <nuxt-link to="/feature/customer-health" class="mb-8 flex justify-left  group">
      <img :src="require(`~/assets/images/brand/nav-customer-health.svg`)" class="w-8"/>
      <div class="w-56 ml-4">
        <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Customer Health</h4>
        <p class="text-brand-brown group-hover:text-brand-blue">Automatic risk scoring</p>
      </div>
    </nuxt-link>
  </div>

  <div>
    <nuxt-link to="/feature/cancellation-insights" class="mb-8 flex justify-left  group">
      <img :src="require(`~/assets/images/brand/nav-insight-ai.svg`)" />
      <div class="w-56 ml-4">
        <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Powerful Metrics</h4>
        <p class="text-brand-brown group-hover:text-brand-blue">Data that speaks plainly</p>
      </div>
    </nuxt-link>
  </div>

  <div>
    <nuxt-link to="/feature/customer-insights-ai" class="mb-8 flex justify-left  group">
      <img :src="require(`~/assets/images/brand/nav-insights-ai.svg`)" />
      <div class="w-56 ml-4">
        <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Insights AI</h4>
        <p class="text-brand-brown group-hover:text-brand-blue">At-scale feedback analysis</p>
      </div>
    </nuxt-link>
  </div>

  <div>
    <nuxt-link to="/feature/customer-timelines" class="mb-8 flex justify-left  group">
      <img :src="require(`~/assets/images/brand/nav-timelines.svg`)" />
      <div class="w-56 ml-4">
        <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Customer Timelines</h4>
        <p class="text-brand-brown group-hover:text-brand-blue">Granular customer analytics</p>
      </div>
    </nuxt-link>
  </div>

    <!-- 
    <nuxt-link to="/feature/managed-accounts" class="mb-8 flex justify-left  group">
      <img :src="require(`~/assets/images/brand/nav-managed.svg`)" />
      <div class="w-56 ml-4">
        <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Managed For You</h4>
        <p class="text-brand-brown group-hover:text-brand-blue">Peace-of-mind retention</p>
      </div>
    </nuxt-link>
    -->

    <nuxt-link to="/integrations/" class="mb-8 flex justify-left  group">
      <img :src="require(`~/assets/images/brand/nav-integrations.svg`)" />
      <div class="w-56 ml-4">
        <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Integrations</h4>
        <p class="text-brand-brown group-hover:text-brand-blue">Connect with tools you use</p>
      </div>
    </nuxt-link>
  </div>

  <!--
    <nuxt-link to="/feature/customer-segmentation" class="mb-8 flex justify-left md:justify-start group">
      <img :src="require(`~/assets/images/brand/nav-segments.svg`)" />
      <div class="w-56 ml-4">
        <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Customer Segments</h4>
        <p class="text-brand-brown group-hover:text-brand-blue">Automatic personalization</p>
      </div>
    </nuxt-link>

    <nuxt-link to="/feature/dynamic-offers" class="mb-8 flex justify-center md:justify-end group">
      <img :src="require(`~/assets/images/brand/nav-offers.svg`)" />
      <div class="w-56 ml-4">
        <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Targeted Offers</h4>
        <p class="text-brand-brown group-hover:text-brand-blue">Increase delight, reduce churn</p>
      </div>
    </nuxt-link>

    <nuxt-link to="/feature/subscription-pauses" class="mb-8 flex justify-center md:justify-start group">
      <img :src="require(`~/assets/images/brand/nav-pauses.svg`)" />
      <div class="w-56 ml-4">
        <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Subscription Pauses</h4>
        <p class="text-brand-brown group-hover:text-brand-blue">Freeze payments, limit access</p>
      </div>
    </nuxt-link>

    <nuxt-link to="/feature/no-code-editor" class="mb-8 flex justify-center md:justify-end group">
      <img :src="require(`~/assets/images/brand/nav-no-code.svg`)" />
      <div class="w-56 ml-4">
        <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">No-Code Editing</h4>
        <p class="text-brand-brown group-hover:text-brand-blue">Tweak everything without help</p>
      </div>
    </nuxt-link>

    <nuxt-link to="/feature/session-recordings" class="mb-8 flex justify-center md:justify-start group">
      <img :src="require(`~/assets/images/brand/nav-recordings.svg`)" />
      <div class="w-56 ml-4">
        <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Session Recordings</h4>
        <p class="text-brand-brown group-hover:text-brand-blue">Experience every flow</p>
      </div>
    </nuxt-link>

    <nuxt-link to="/feature/webhooks" class="mb-8 flex justify-center md:justify-end group">
      <img :src="require(`~/assets/images/brand/nav-webhooks.svg`)" />
      <div class="w-56 ml-4">
        <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Webhooks</h4>
        <p class="text-brand-brown group-hover:text-brand-blue">Custom callbacks</p>
      </div>
    </nuxt-link>
  -->
</template>

<script>
export default {
  name: 'Features',
};
</script>
