<template>
  <div class="container max-w-screen-2xl lg:px-36">
    <div class="bg-brand-sand font-semibold rounded-lg p-8 pl-12">
      <p class="text-2xl md:text-3xl mt-4 text-brand-black tracking-tight leading-snug">
        {{ headline }}
      </p>
      <p class="text-2xl md:text-3xl mt-2 text-brand-medium-brown tracking-tight leading-snug">
        {{ subtitle }}
      </p>
      <div class="my-8">
        <a href="https://app.churnkey.co/register">
          <ck-button size="lg">Start Free <span class="animate-arrow">→</span></ck-button>
        </a>
      </div>

      <div class="text-brand-brown mt-10 mb-2" v-if="checklist.length">
        <div v-for="feature in checklist" :key="feature">
          <font-awesome-icon :icon="['fas', 'check']" class="mr-2" />
          {{ feature }}
        </div>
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
      default: 'Build a bigger SaaS business with Churnkey.',
    },
    subtitle: {
      type: String,
      default: 'Get started now.',
    },
    actionText: {
      type: String,
      default: 'Start Free <span class="animate-arrow">→</span>',
    },
    checklist: {
      type: Array,
      default() {
        return ['Start with a free trial', 'Cancel anytime', 'Guided implementations available'];
      },
    },
  },
};
</script>
