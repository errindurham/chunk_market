<template>
  <div class="container max-w-screen-lg">
    <div class="bg-brand-sand font-semibold rounded-lg p-8">
      <p class="text-2xl md:text-3xl mt-4 text-brand-black tracking-tight leading-snug">
        {{ headline }}
      </p>
      <p class="text-2xl md:text-3xl mt-2 text-brand-medium-brown tracking-tight leading-snug">
        {{ subtitle }}
      </p>
      <div class="my-8">
        <a href="https://app.churnkey.co/register">
          <ck-button size="lg">{{ actionText }}</ck-button>
        </a>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'CallToAction',
  props: {
    headline: {
      type: String,
      default: 'Build a bigger SaaS business with Churnkey',
    },
    subtitle: {
      type: String,
      default: 'Get started now.',
    },
    actionText: {
      type: String,
      default: 'Get Started for Free →',
    },
  },
};
</script>
