<template>
  <div class="md:grid grid-cols-2 text-left ml-8 font-medium">
    <nuxt-link to="/feature/cancel-flows" class="mb-8 flex justify-center md:justify-end group">
      <img :src="require(`~/assets/images/brand/nav-insights.svg`)" />

      <div class="w-56 ml-4">
        <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Personalized Cancel Flows</h4>
        <p class="text-brand-brown group-hover:text-brand-blue">Reduce voluntary churn</p>
      </div>
    </nuxt-link>

    <nuxt-link to="/feature/cancellation-insights" class="mb-8 flex justify-center md:justify-end group">
      <img :src="require(`~/assets/images/brand/nav-insights.svg`)" />
      <div class="w-56 ml-4">
        <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Failed Payment Recovery</h4>
        <p class="text-brand-brown group-hover:text-brand-blue">Dunning so good, it's free</p>
      </div>
    </nuxt-link>

    <nuxt-link to="/feature/cancellation-insights" class="mb-8 flex justify-center md:justify-end group">
      <img :src="require(`~/assets/images/brand/nav-insights.svg`)" />
      <div class="w-56 ml-4">
        <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Powerful Metrics</h4>
        <p class="text-brand-brown group-hover:text-brand-blue">Data that speaks plainly</p>
      </div>
    </nuxt-link>

    <nuxt-link to="/feature/cancellation-insights" class="mb-8 flex justify-center md:justify-end group">
      <img :src="require(`~/assets/images/brand/nav-insights.svg`)" />

      <div class="w-56 ml-4">
        <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Feedback Insights AI</h4>
        <p class="text-brand-brown group-hover:text-brand-blue">At-scale sentiment analysis</p>
      </div>
    </nuxt-link>

    <nuxt-link to="/feature/customer-segmentation" class="mb-8 flex justify-center md:justify-start group">
      <img :src="require(`~/assets/images/brand/nav-segments.svg`)" />

      <div class="w-56 ml-4">
        <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Segments</h4>
        <p class="text-brand-brown group-hover:text-brand-blue">Craft unique experiences</p>
      </div>
    </nuxt-link>

    <nuxt-link to="/feature/dynamic-offers" class="mb-8 flex justify-center md:justify-end group">
      <img :src="require(`~/assets/images/brand/nav-offers.svg`)" />

      <div class="w-56 ml-4">
        <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Dynamic Offers</h4>
        <p class="text-brand-brown group-hover:text-brand-blue">Deals to prevent churn</p>
      </div>
    </nuxt-link>

    <nuxt-link to="/feature/session-recordings" class="mb-8 flex justify-center md:justify-start group">
      <img :src="require(`~/assets/images/brand/nav-recordings.svg`)" />

      <div class="w-56 ml-4">
        <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Session Recordings</h4>
        <p class="text-brand-brown group-hover:text-brand-blue">See how customers react</p>
      </div>
    </nuxt-link>

    <nuxt-link to="/feature/no-code-editor" class="mb-8 flex justify-center md:justify-end group">
      <img :src="require(`~/assets/images/brand/nav-no-code.svg`)" />

      <div class="w-56 ml-4">
        <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">No-Code Editing</h4>
        <p class="text-brand-brown group-hover:text-brand-blue">Ship changes, fast</p>
      </div>
    </nuxt-link>

    <nuxt-link to="/feature/subscription-pauses" class="mb-8 flex justify-center md:justify-start group">
      <img :src="require(`~/assets/images/brand/nav-pauses.svg`)" />

      <div class="w-56 ml-4">
        <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Subscription Pauses</h4>
        <p class="text-brand-brown group-hover:text-brand-blue">Empower your customers</p>
      </div>
    </nuxt-link>

    <nuxt-link to="/feature/webhooks" class="mb-8 flex justify-center md:justify-end group">
      <img :src="require(`~/assets/images/brand/nav-webhooks.svg`)" />

      <div class="w-56 ml-4">
        <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Webhooks</h4>
        <p class="text-brand-brown group-hover:text-brand-blue">Custom callbacks</p>
      </div>
    </nuxt-link>

    <nuxt-link to="/feature/integrations" class="mb-8 flex justify-center md:justify-start group">
      <img :src="require(`~/assets/images/brand/nav-integrations.svg`)" />

      <div class="w-56 ml-4">
        <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Integrations</h4>
        <p class="text-brand-brown group-hover:text-brand-blue">Connect with tools you use</p>
      </div>
    </nuxt-link>
  </div>
</template>

<script>
export default {
  name: 'Features',
};
</script>
