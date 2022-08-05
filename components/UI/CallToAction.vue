<template>
  <div class="container max-w-screen-2xl lg:px-36">
    <div class="bg-brand-sand rounded-lg p-8 pl-12">
      <p class="text-2xl md:text-3xl mt-4 text-brand-black font-bold">
        {{ headline }}
      </p>
      <p class="text-xl mt-2 text-brand-brown font-medium">
        {{ subtitle }}
      </p>
      <div class="my-8">
        <div @click="scheduleCall" class="my-8">
          <ck-button size="lg">Chat With Us <span class="animate-arrow">→</span></ck-button>
        </div>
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
      default: 'Let us show you how Churnkey outsmarts basic churn reduction and retention software.',
    },
    subtitle: {
      type: String,
      default:
        'Have a quick chat with one of our in-house churn obsessives. We’ll take you on a quick, friendly, no-pressure walkthrough of what we do. You’ll learn why so many companies are graduating from legacy cancellation reduction, engagement, and metrics platforms. And you’ll see why they trust Churnkey to boost their revenue while leaving their existing customers happier.',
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
  methods: {
    scheduleCall() {
      // eslint-disable-next-line no-undef
      SavvyCal('open', { link: 'churnkey-team/demo', metadata: { page: window.location.pathname }, theme: 'os' });
    },
  },
};
</script>
