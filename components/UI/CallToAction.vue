<!-- Test-->
<template>
  <div class="relative pb-16 bg-white mx-2 md:mx-8 lg:mx-0">
    <div class="hidden absolute top-0 inset-x-0 h-1/2 lg:block" aria-hidden="true" />
    <div class="max-w-7xl mx-auto bg-white lg:bg-transparent lg:px-8">
      <div class="lg:grid lg:grid-cols-12">
        <div class="relative z-10 lg:col-start-1 lg:row-start-1 lg:col-span-4 lg:py-16 lg:bg-transparent">
          <div class="absolute inset-x-0 h-1/2 lg:hidden" aria-hidden="true" />
          <div class="max-w-md mx-auto px-4 sm:max-w-xl sm:px-6 lg:max-w-none lg:p-0">
            <div class="">
              <img class="object-cover object-center translate-y-20" src="~/static/images/brand/cta-flair.svg" alt="" />
            </div>
          </div>
        </div>

        <div
          class="relative bg-white lg:col-start-3 lg:row-start-1 lg:col-span-10 rounded-3xl lg:grid lg:grid-cols-10 lg:items-center border-brand-purple border-4 pt-24 py-12 md:py-20 mx-8 md:mx-0"
        >
          <div
            class="relative max-w-md mx-auto py-16 md:py-12 px-8 md:px-12 space-y-6 sm:max-w-3xl  lg:max-w-none lg:p-0 lg:col-start-4 lg:col-span-6"
          >
            <h2 class="text-3xl tracking-tight font-bold text-brand-black" id="join-heading">{{ headline }}</h2>
            <p class="text-lg text-brand-brown">{{ subtitle }}</p>
            <a
              class="block w-full py-4 px-8 text-center bg-brand-blue border border-transparent rounded-md shadow-md text-base font-semibold text-white sm:inline-block sm:w-auto cursor-pointer"
              @click="scheduleCall"
              >Chat With Us</a
            >
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<!-- End Test -->

<script>
export default {
  name: 'CallToAction',
  props: {
    headline: {
      type: String,
      default: 'Let us show you how Churnkey outsmarts legacy retention products.',
    },
    subtitle: {
      type: String,
      default:
        'We’ll take you on a quick, friendly, no-pressure walkthrough of what we do. And you’ll see why so many companies are graduating to Churnkey to boost revenue, recover failed payments, make customers happier.',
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
      SavvyCal('open', { link: 'churnkey-team/retention-strategy', metadata: { page: window.location.pathname }, theme: 'os' });
    },
  },
};
</script>