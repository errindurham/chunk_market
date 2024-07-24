<template>
  <div class="">
    <div class="max-w-7xl mx-auto bg-white py-16 sm:py-24 sm:px-6 lg:px-8">
      <!-- xs to lg -->
      <div class="max-w-2xl mx-auto space-y-16 lg:hidden">
        <section v-for="(tier, tierIdx) in tiers" :key="tier.name">
          <div class="px-4 mb-8">
            <h2 class="text-lg leading-6 font-medium text-brand-black">{{ tier.name }}</h2>
            <p class="mt-4">
              <span class="text-4xl font-extrabold text-brand-black">${{ tier.priceMonthly }}+</span>
              {{ ' ' }}
              <span class="text-base font-medium text-gray-500">/mo</span>
            </p>
            <p class="mt-4 text-base text-brand-brown">{{ tier.description }}</p>
            <a
              :href="tier.href"
              class="mt-6 block border block-w-full border-brand-blue shadow-md rounded-md bg-brand-blue w-full py-3 text-sm font-semibold text-white text-center hover:opacity-90 tracking-normal"
              >Implement Now <span class="animate-arrow">→</span></a
            >
          </div>

          <table v-for="section in sections" :key="section.name" class="w-full">
            <caption
              class="bg-brand-sand border-t border-brand-dark-sand py-3 px-4 text-sm font-medium text-brand-black text-left"
            >
              {{
                section.name
              }}
            </caption>
            <thead>
              <tr>
                <th class="sr-only" scope="col">Feature</th>
                <th class="sr-only" scope="col">Included</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-brand-dark-sand">
              <tr v-for="feature in section.features" :key="feature.name" class="border-t border-brand-dark-sand">
                <th class="py-5 px-4 text-sm font-normal text-brand-brown text-left" scope="row">
                  {{ feature.name }}
                </th>
                <td class="py-5 pr-10 text-right">
                  <span v-if="typeof feature.tiers[tier.name] === 'string'" class="block text-sm text-gray-700">{{
                    feature.tiers[tier.name]
                  }}</span>
                  <template v-else>
                    <font-awesome-icon
                      v-if="feature.tiers[tier.name] === true"
                      :icon="['fas', 'check']"
                      class="text-brand-green"
                      aria-hidden="true"
                    />
                    <font-awesome-icon
                      v-else
                      :icon="['fas', 'minus']"
                      class="text-brand-dark-sand"
                      aria-hidden="true"
                    />
                    <span class="sr-only">{{ feature.tiers[tier.name] === true ? 'Yes' : 'No' }}</span>
                  </template>
                </td>
              </tr>
            </tbody>
          </table>

          <div :class="[tierIdx < tiers.length - 1 ? 'py-5 border-b' : 'pt-5', 'border-t border-gray-200 px-4']">
            <a
              :href="tier.href"
              class="block w-full bg-brand-blue border border-brand-blue rounded-md py-3 text-sm font-semibold text-white text-center hover:opacity-90 shadow-md tracking-normal"
              >Implement Now <span class="animate-arrow">→</span></a
            >
          </div>
        </section>
      </div>

      <!-- lg+ -->
      <div class="hidden lg:block">
        <table class="w-full h-px table-fixed">
          <caption class="sr-only">
            Pricing plan comparison
          </caption>
          <thead>
            <tr>
              <th class="pb-4 px-6 text-sm font-semibold text-brand-black text-left tracking-normal" scope="col">
                <span class="sr-only">Feature by</span>
                <span>Plans</span>
              </th>
              <th
                v-for="tier in tiers"
                :key="tier.name"
                class="w-1/4 pb-4 px-6 text-2xl leading-6 font-semibold text-left"
                :class="tier.textClass"
                scope="col"
              >
                {{ tier.name }}
              </th>
            </tr>
          </thead>
          <tbody class="border-t border-brand-dark-sand divide-y divide-brand-dark-sand">
            <tr>
              <th
                class="py-8 px-6 text-sm font-semibold text-brand-black text-left align-top tracking-normal"
                scope="row"
              >
                Pricing
              </th>
              <td v-for="tier in tiers" :key="tier.name" class="h-full py-8 px-6 align-top">
                <div class="relative h-full table">
                  <p>
                    <span class="text-4xl font-extrabold text-brand-black">${{ tier.priceMonthly }}+</span>
                    {{ ' ' }}
                    <span class="text-base font-medium text-gray-500">/mo</span>
                  </p>
                  <p class="mt-4 mb-16 text-base text-brand-brown">{{ tier.description }}</p>
                  <a
                    :href="tier.href"
                    class="absolute bottom-0 flex-grow block w-full bg-brand-blue border border-brand-blue rounded-md py-3 text-sm font-semibold text-white text-center hover:opacity-90 shadow-md tracking-normal"
                    >Implement Now <span class="animate-arrow">→</span></a
                  >
                </div>
              </td>
            </tr>
            <template v-for="section in sections">
              <tr :key="section.name">
                <th
                  class="bg-brand-sand py-3 pl-6 text-base font-semibold text-brand-black text-left"
                  colspan="4"
                  scope="colgroup"
                >
                  {{ section.name }}
                </th>
              </tr>
              <tr v-for="feature in section.features" :key="feature.name">
                <th class="py-5 px-6 text-sm font-medium text-brand-brown text-left" scope="row">
                  {{ feature.name }}
                </th>
                <td v-for="tier in tiers" :key="tier.name" class="py-5 px-6">
                  <span
                    v-if="typeof feature.tiers[tier.name] === 'string'"
                    class="block text-sm text-brand-brown font-light"
                    >{{ feature.tiers[tier.name] }}</span
                  >
                  <template v-else>
                    <font-awesome-icon
                      v-if="feature.tiers[tier.name] === true"
                      :icon="['fas', 'check']"
                      class="text-brand-green"
                      aria-hidden="true"
                    />
                    <font-awesome-icon
                      v-else
                      :icon="['fas', 'minus']"
                      class="text-brand-dark-sand"
                      aria-hidden="true"
                    />
                    <span class="sr-only"
                      >{{ feature.tiers[tier.name] === true ? 'Included' : 'Not included' }} in {{ tier.name }}</span
                    >
                  </template>
                </td>
              </tr>
            </template>
          </tbody>
          <tfoot>
            <tr class="border-t border-gray-200">
              <th class="sr-only" scope="row">Choose your plan</th>
              <td v-for="tier in tiers" :key="tier.name" class="pt-5 px-6">
                <a
                  :href="tier.href"
                  class="block w-full bg-brand-blue border border-brand-blue rounded-md py-3 text-sm font-semibold text-white text-center hover:opacity-90 shadow-md tracking-normal"
                  >Implement Now <span class="animate-arrow">→</span></a
                >
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  </div>
</template>

<script>
const tiers = [
  {
    label: 'Early Stage',
    name: 'Early',
    href: 'https://app.churnkey.co/register',
    priceAnnually: '950',
    priceMonthly: '95',
    description: 'Up to $30,000 in MRR',
    textClass: 'text-brand-brown',
  },
  {
    label: 'Growth',
    name: 'Growth',
    href: 'https://app.churnkey.co/register',
    priceAnnually: '2,650',
    priceMonthly: '265',
    description: '$30,000 to $100,000 MRR',
    textClass: 'text-brand-green',
  },
  {
    label: 'Enterprise',
    name: 'Enterprise',
    href: 'https://app.churnkey.co/register',
    priceAnnually: '4,950',
    priceMonthly: '495',
    description: 'At least $100,000 in MRR',
    textClass: 'text-brand-red',
  },
];
const sections = [
  {
    name: 'Embedded Cancellation Flow',
    features: [
      { name: 'Cancel Experience', tiers: { Early: true, Growth: true, Enterprise: true } },
      { name: 'Subscription Pauses', tiers: { Early: true, Growth: true, Enterprise: true } },
      { name: 'Dynamic Coupon Offers', tiers: { Early: true, Growth: true, Enterprise: true } },
      { name: 'No-Code Editing', tiers: { Early: true, Growth: true, Enterprise: true } },
      { name: 'Churnkey Trust Badges', tiers: { Early: true, Growth: true, Enterprise: 'Optional' } },
    ],
  },
  {
    name: 'Reporting',
    features: [
      { name: 'Offers Dashboard', tiers: { Early: true, Growth: true, Enterprise: true } },
      { name: 'Cancellation Insights', tiers: { Early: true, Growth: true, Enterprise: true } },
      {
        name: 'Session Recordings',
        tiers: { Early: 'Up to 50 sessions', Growth: 'Up to 500 sessions', Enterprise: 'Unlimited sessions' },
      },
      { name: 'Real-Time Session Alerts', tiers: { Growth: 'Slack integration', Enterprise: 'Slack integration' } },
    ],
  },
  {
    name: 'Account',
    features: [
      { name: 'Team Members', tiers: { Early: '1', Growth: 'Up to 5', Enterprise: 'Unlimited team members' } },
      {
        name: 'Dedicated Account Representative',
        tiers: { Early: 'Email, chat support', Growth: 'Email, chat, and call support', Enterprise: true },
      },
      { name: 'Onboarding & Training', tiers: { Growth: true, Enterprise: true } },
      { name: 'Invoicing', tiers: { Growth: true, Enterprise: true } },
      { name: 'Live Implementation Session', tiers: { Enterprise: true } },
      { name: 'Master Service Agreement', tiers: { Enterprise: true } },
    ],
  },
];

export default {
  name: 'PricingTable',
  data() {
    return {
      tiers,
      sections,
    };
  },
};
</script>
