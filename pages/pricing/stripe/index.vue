<template>
  <div>
    <div class="pt-14">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <nuxt-img
            loading="lazy"
            placeholder
            class="align-middle inline mb-10  hover:rotate-6 text-brand-black hover:scale-125 transition-all"
            src="/images/pricing/roi.svg"
          />
          <h2 class="font-semibold text-3xl text-brand-black sm:text-4xl">
            “This will be a complete game changer for our business. 10/10 recommend.”
          </h2>
          <div class="md:flex md:items-center md:justify-center py-4">
            <div class="md:flex-shrink-0">
              <img class="mx-auto h-10 w-10 rounded-full" src="/images/people/charley-headshot.jpeg" />
            </div>
            <div class="mt-3 text-center md:mt-0 md:ml-4 md:flex md:items-center">
              <div class="text-base font-medium text-brand-black">
                <slot name="author">Charley Burtwistle</slot>
              </div>

              <svg class="hidden md:block mx-1 h-5 w-5 text-brand-yellow" fill="currentColor" viewBox="0 0 20 20">
                <path d="M11 0h3L9 20H6l5-20z" />
              </svg>

              <div class="text-base font-medium text-brand-brown">
                <slot name="title">Senior Director of Core Subscription, Buildertrend</slot>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <logo-divider></logo-divider>

    <div class="container max-w-screen-xl text-center">
      <h2 class="text-3xl font-semibold text-center text-brand-black mb-4">
        How do you want to automate your retention?
      </h2>
      <p class="text-xl font-medium text-brand-brown hidden lg:block">
          <a href="#payment-recovery">Recover payments</a>, <a href="#voluntary-churn">reduce voluntary churn</a>, or <a href="#full-platform">let us do it all for you</a>.
      </p>
    </div>

    <template>
      <div class="bg-white">
        <div class="mx-auto max-w-7xl px-6 lg:px-8">
          <!-- xs to lg -->
          <div class="mx-auto mt-12 max-w-lg space-y-8 sm:mt-16 lg:hidden">
            <div class="space-y-2">
              <img
                src="/images/pricing/badge-dunning.svg"
                loading="lazy"
                class="w-[40px] inline-block -ml-2 border-white border-4 rounded-3xl z-10 hover:scale-125 transition-all"
              />
              <h2 class="font-semibold text-2xl text-brand-black">
                Payment Recovery
              </h2>
              <h3 class="font-medium text-brand-brown text-xl">
                Recover up to 89% of failed payments with the Churnkey involuntary churn platform.
              </h3>
            </div>
            <section
              v-for="tier in tiers"
              :key="tier.id"
              :class="[
                tier.mostPopular ? 'rounded-xl bg-brand-light-sand ring-1 ring-inset ring-brand-sand' : 'p-0',
                'p-8',
              ]"
            >
              <h3 :id="tier.id" class="text-md font-semibold leading-6 text-brand-purple">{{ tier.name }}</h3>
              <p class="mt-2 flex items-baseline gap-x-1 text-brand-black">
                <span class="text-4xl font-semibold">{{ tier.priceMonthlyPr }}</span>
                <span class="text-sm font-medium">{{ tier.interval }}</span>
              </p>
              <p>
                {{ tier.descriptionPr }}
              </p>
              <a
                :href="tier.href"
                :aria-describedby="tier.id"
                :class="[
                  tier.mostPopular
                    ? 'bg-brand-blue text-white hover:bg-blue-700'
                    : 'text-brand-blue ring-2 ring-inset ring-blue-200 hover:ring-blue-300',
                  'mt-8 block rounded-md py-3 px-3 text-center text-md font-semibold leading-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue',
                ]"
                >{{ tier.buttonLabel }}
                <span class="animate-arrow">
                  <font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
                </span>
              </a>
              <ul role="list" class="mt-10 space-y-4 text-sm leading-6 text-brand-black">
                <li v-for="section in prSections" :key="section.name">
                  <ul role="list" class="space-y-4">
                    <template v-for="feature in section.features">
                      <li :key="feature.name" v-if="feature.tiers[tier.name]" class="flex gap-x-3">
                        <CheckIcon class="h-6 w-5 flex-none text-blue-700" aria-hidden="true" />
                        <span>
                          {{ feature.name }}
                          {{ ' ' }}
                          <span
                            v-if="typeof feature.tiers[tier.name] === 'string'"
                            class="text-sm leading-6 text-brand-brown"
                            >({{ feature.tiers[tier.name] }})</span
                          >
                        </span>
                      </li>
                    </template>
                  </ul>
                </li>
              </ul>
            </section>
          </div>

          <!-- lg+ -->
          <div class="isolate mt-20 hidden lg:block" id="payment-recovery">
            <div class="relative -mx-8">
              <div v-if="tiers.some((tier) => tier.mostPopular)" class="absolute inset-x-4 inset-y-0 -z-10 flex">
                <div
                  class="flex w-1/4 px-4"
                  aria-hidden="true"
                  :style="{ marginLeft: `${(tiers.findIndex((tier) => tier.mostPopular) + 1) * 25}%` }"
                >
                  <div class="w-full rounded-t-xl border-x border-t border-brand-sand bg-brand-light-sand" />
                </div>
              </div>
              <table class="w-full table-fixed border-separate border-spacing-x-8 text-left">
                <caption class="sr-only">
                  Pricing plan comparison
                </caption>
                <colgroup>
                  <col class="w-1/4" />
                  <col class="w-1/4" />
                  <col class="w-1/4" />
                  <col class="w-1/4" />
                </colgroup>
                <thead>
                  <tr>
                    <td>
                      <img
                        src="/images/pricing/badge-dunning.svg"
                        loading="lazy"
                        class="w-[40px] inline-block -ml-2 -mb-2 border-white border-4 rounded-3xl z-10 hover:scale-125 transition-all"
                      />
                    </td>
                    <th v-for="tier in tiers" :key="tier.id" scope="col" class="px-6 pt-6 xl:px-8 xl:pt-8">
                      <div class="text-md font-semibold leading-7 text-brand-purple">{{ tier.name }}</div>
                    </th>
                  </tr>
                </thead>
                <tbody class="leading-relaxed">
                  <tr>
                    <th scope="row" class="align-top">
                      <h2 class="font-semibold text-2xl text-brand-black pb-2">
                        Payment Recovery
                        <a href="#interval" class="text-xl">
                          *
                        </a>
                      </h2>
                      <h3 class="font-medium text-brand-brown text-xl">
                        Recover up to 89% of failed payments with the Churnkey involuntary churn platform.
                      </h3>
                    </th>
                    <td v-for="tier in tiers" :key="tier.id" class="px-6 pt-2 xl:px-8">
                      <div class="flex items-baseline gap-x-1 text-brand-black">
                        <span class="text-4xl font-semibold">{{ tier.priceMonthlyPr }}</span>
                        <span class="text-sm font-medium leading-6">{{ tier.interval }}</span>
                      </div>
                      <p class="text-brand-brown text-sm">
                        {{ tier.descriptionPr }}
                      </p>
                      <a
                        :href="tier.href"
                        :class="[
                          tier.mostPopular
                            ? 'bg-brand-blue text-white hover:bg-blue-700'
                            : 'text-brand-blue ring-2 ring-inset ring-blue-200 hover:ring-blue-300',
                          'mt-8 block rounded-md py-4 px-3 text-center text-md font-semibold leading-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 cursor-pointer',
                        ]"
                      >
                        {{ tier.buttonLabel }}
                        <span class="animate-arrow">
                          <font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
                        </span>
                      </a>
                    </td>
                  </tr>
                  <template v-for="(section, sectionIdx) in prSections">
                    <tr :key="section.name">
                      <th
                        scope="colgroup"
                        colspan="4"
                        :class="[
                          sectionIdx === 0 ? 'pt-8' : 'pt-16',
                          'pb-4 text-sm font-semibold leading-6 text-gray-900',
                        ]"
                      >
                        {{ section.name }}
                        <div class="absolute inset-x-8 mt-4 h-px bg-brand-sand" />
                      </th>
                    </tr>
                    <tr v-for="feature in section.features" :key="feature.name">
                      <th scope="row" class="py-4 text-sm font-medium leading-6 text-brand-black">
                        <div class="group relative w-max">
                          <span class="border-brand-brown cursor-default border-b-2 border-dotted">
                            {{ feature.name }}
                          </span>
                          <span
                            class="pointer-events-none absolute -top-8 -left-0 w-max opacity-0 transition-opacity group-hover:opacity-100 bg-brand-black rounded-md text-white font-medium px-2 py-1"
                          >
                            {{ feature.tooltip }}
                          </span>
                        </div>
                        <div class="absolute inset-x-8 mt-4 h-px bg-brand-sand" />
                      </th>
                      <td v-for="tier in tiers" :key="tier.id" class="px-6 py-4 xl:px-8 text-center">
                        <div
                          v-if="typeof feature.tiers[tier.name] === 'string'"
                          class="text-center text-sm leading-6 text-brand-brown"
                        >
                          {{ feature.tiers[tier.name] }}
                        </div>
                        <template v-else>
                          <!-- Check if the feature tier is true -->
                          <font-awesome-icon
                            v-if="feature.tiers[tier.name] === true"
                            :icon="['fas', 'check']"
                            class="w-5 h-5 inline-block mx-auto text-brand-green"
                          >
                          </font-awesome-icon>
                          <!-- Else, show nothing -->
                          <span class="sr-only"
                            >{{ feature.tiers[tier.name] === true ? 'Included' : 'Not included' }} in
                            {{ tier.name }}</span
                          >
                        </template>
                      </td>
                    </tr>
                  </template>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </template>


    <template>
      <div class="bg-white">
        <div class="mx-auto max-w-7xl px-6 lg:px-8">
          <!-- xs to lg -->
          <div class="mx-auto mt-12 max-w-lg space-y-8 sm:mt-16 lg:hidden">
            <div class="space-y-2">
              <img
                src="/images/pricing/badge-flows.svg"
                loading="lazy"
                class="w-[40px] align-middle -ml-1 inline-block border-white border-4 rounded-3xl z-0 hover:scale-125 transition-all"
              />
              <h2 class="font-semibold text-2xl text-brand-black">
                Voluntary Churn
              </h2>
              <h3 class="font-medium text-brand-brown text-xl">
                Lower your cancellations, make customers happier, reactivate customers.
              </h3>
            </div>
            <section
              v-for="tier in tiers"
              :key="tier.id"
              :class="[
                tier.mostPopular ? 'rounded-xl bg-brand-light-sand ring-1 ring-inset ring-brand-sand' : 'p-0',
                'p-8',
              ]"
            >
              <h3 :id="tier.id" class="text-md font-semibold leading-6 text-brand-purple">{{ tier.name }}</h3>
              <p class="mt-2 flex items-baseline gap-x-1 text-brand-black">
                <span class="text-4xl font-semibold">{{ tier.priceMonthlyCf }}</span>
                <span class="text-sm font-medium">{{ tier.interval }}</span>
              </p>
              <p>
                {{ tier.descriptionCf }}
              </p>
              <a
                :href="tier.href"
                :aria-describedby="tier.id"
                :class="[
                  tier.mostPopular
                    ? 'bg-brand-blue text-white hover:bg-blue-700'
                    : 'text-brand-blue ring-2 ring-inset ring-blue-200 hover:ring-blue-300',
                  'mt-8 block rounded-md py-3 px-3 text-center text-md font-semibold leading-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue',
                ]"
                >{{ tier.buttonLabel }}
                <span class="animate-arrow">
                  <font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
                </span>
              </a>

              <ul role="list" class="mt-10 space-y-4 text-sm leading-6 text-brand-black">
                <li v-for="section in cfSections" :key="section.name">
                  <ul role="list" class="space-y-4">
                    <template v-for="feature in section.features">
                      <li :key="feature.name" v-if="feature.tiers[tier.name]" class="flex gap-x-3">
                        <CheckIcon class="h-6 w-5 flex-none text-blue-700" aria-hidden="true" />
                        <span>
                          {{ feature.name }}
                          {{ ' ' }}
                          <span
                            v-if="typeof feature.tiers[tier.name] === 'string'"
                            class="text-sm leading-6 text-brand-brown"
                            >({{ feature.tiers[tier.name] }})</span
                          >
                        </span>
                      </li>
                    </template>
                  </ul>
                </li>
              </ul>
            </section>
          </div>

          <!-- lg+ -->
          <div class="isolate mt-10 hidden lg:block" id="voluntary-churn">
            <div class="relative -mx-8">
              <div v-if="tiers.some((tier) => tier.mostPopular)" class="absolute inset-x-4 inset-y-0 -z-10 flex">
                <div
                  class="flex w-1/4 px-4"
                  aria-hidden="true"
                  :style="{ marginLeft: `${(tiers.findIndex((tier) => tier.mostPopular) + 1) * 25}%` }"
                >
                  <div class="w-full rounded-t-xl border-x border-t border-brand-sand bg-brand-light-sand" />
                </div>
              </div>
              <table class="w-full table-fixed border-separate border-spacing-x-8 text-left">
                <caption class="sr-only">
                  Pricing plan comparison
                </caption>
                <colgroup>
                  <col class="w-1/4" />
                  <col class="w-1/4" />
                  <col class="w-1/4" />
                  <col class="w-1/4" />
                </colgroup>
                <thead>
                  <tr>
                    <td>
                      <img
                        src="/images/pricing/badge-flows.svg"
                        loading="lazy"
                        class="w-[40px] align-middle -ml-1 -mb-2 inline-block border-white border-4 rounded-3xl z-0 hover:scale-125 transition-all"
                      />
                    </td>
                    <th v-for="tier in tiers" :key="tier.id" scope="col" class="px-6 pt-6 xl:px-8 xl:pt-8">
                      <div class="text-md font-semibold leading-7 text-brand-purple">{{ tier.name }}</div>
                    </th>
                  </tr>
                </thead>
                <tbody class="leading-relaxed">
                  <tr>
                    <th scope="row" class="align-top">
                      <h2 class="font-semibold text-2xl text-brand-black pb-2">
                        Voluntary Churn
                        <a href="#interval" class="text-xl">
                          *
                        </a>
                      </h2>
                      <h3 class="font-medium text-brand-brown text-xl">
                        Lower your cancellations, make customers happier, reactivate customers.
                      </h3>
                    </th>
                    <td v-for="tier in tiers" :key="tier.id" class="px-6 pt-2 xl:px-8">
                      <div class="flex items-baseline gap-x-1 text-brand-black">
                        <span class="text-4xl font-semibold">{{ tier.priceMonthlyCf }}</span>
                        <span class="text-sm font-medium leading-6">{{ tier.interval }}</span>
                      </div>
                      <p class="text-brand-brown text-sm">
                        {{ tier.descriptionCf }}
                      </p>
                      <a
                        :href="tier.href"
                        :class="[
                          tier.mostPopular
                            ? 'bg-brand-blue text-white hover:bg-blue-700'
                            : 'text-brand-blue ring-2 ring-inset ring-blue-200 hover:ring-blue-300',
                          'mt-8 block rounded-md py-3 px-3 text-center text-md font-semibold leading-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 cursor-pointer',
                        ]"
                      >
                        {{ tier.buttonLabel }}
                        <span class="animate-arrow">
                          <font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
                        </span>
                      </a>
                    </td>
                  </tr>
                  <template v-for="(section, sectionIdx) in cfSections">
                    <tr :key="section.name">
                      <th
                        scope="colgroup"
                        colspan="4"
                        :class="[
                          sectionIdx === 0 ? 'pt-8' : 'pt-16',
                          'pb-4 text-sm font-semibold leading-6 text-gray-900',
                        ]"
                      >
                        {{ section.name }}
                        <div class="absolute inset-x-8 mt-4 h-px bg-brand-sand" />
                      </th>
                    </tr>
                    <tr v-for="feature in section.features" :key="feature.name">
                      <th scope="row" class="py-4 text-sm font-medium leading-6 text-brand-black">
                        <div class="group relative w-max">
                          <span class="border-brand-brown cursor-default border-b-2 border-dotted">
                            {{ feature.name }}
                          </span>
                          <span
                            class="pointer-events-none absolute -top-8 -left-0 w-max opacity-0 transition-opacity group-hover:opacity-100 bg-brand-black rounded-md text-white font-medium px-2 py-1"
                          >
                            {{ feature.tooltip }}
                          </span>
                        </div>
                        <div class="absolute inset-x-8 mt-4 h-px bg-brand-sand" />
                      </th>
                      <td v-for="tier in tiers" :key="tier.id" class="px-6 py-4 xl:px-8 text-center">
                        <div
                          v-if="typeof feature.tiers[tier.name] === 'string'"
                          class="text-center text-sm leading-6 text-brand-brown"
                        >
                          {{ feature.tiers[tier.name] }}
                        </div>
                        <template v-else>
                          <!-- Check if the feature tier is true -->
                          <font-awesome-icon
                            v-if="feature.tiers[tier.name] === true"
                            :icon="['fas', 'check']"
                            class="w-5 h-5 inline-block mx-auto text-brand-green"
                          >
                          </font-awesome-icon>
                          <!-- Else, show nothing -->
                          <span class="sr-only"
                            >{{ feature.tiers[tier.name] === true ? 'Included' : 'Not included' }} in
                            {{ tier.name }}</span
                          >
                        </template>
                      </td>
                    </tr>
                  </template>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </template>


    <div class="container max-w-screen-xl text-center pt-20">
      <h2 class="text-2xl font-semibold text-center text-brand-black mb-4">
        Or, let us do it all for you.
      </h2>
      <p class="text-xl font-medium text-brand-brown">
        Automate your entire retention stack with Churnkey.
      </p>
    </div>


    <template>
      <div class="bg-white">
        <div class="mx-auto max-w-7xl px-6 lg:px-8">
          <!-- xs to lg -->
          <div class="mx-auto mt-12 max-w-lg space-y-8 sm:mt-16 lg:hidden">
            <div class="space-y-2">
              <span class="space-y-0">
                <nuxt-img
                  loading="lazy"
                  placeholder
                  class="w-[40px] align-middle -ml-1 -mr-3 inline-block  border-white border-4 rounded-3xl z-0 hover:scale-125 transition-all"
                  src="/images/pricing/badge-flows.svg"
                />
                <nuxt-img
                  loading="lazy"
                  placeholder
                  class="w-[40px] align-middle -mr-2 inline-block  border-white border-4 rounded-3xl z-10 hover:scale-125 transition-all"
                  src="/images/pricing/badge-dunning.svg"
                />
              </span>
              <h2 class="font-semibold text-2xl text-brand-black">
                Full Platform
              </h2>
              <h3 class="font-medium text-brand-brown text-xl">
                Comprehensive retention automation. Access to everything on the Churnkey platform.
              </h3>
            </div>
            <section
              v-for="tier in tiers"
              :key="tier.id"
              :class="[
                tier.mostPopular ? 'rounded-xl bg-brand-light-sand ring-1 ring-inset ring-brand-sand' : 'p-0',
                'p-8',
              ]"
            >
              <h3 :id="tier.id" class="text-md font-semibold leading-6 text-brand-purple">{{ tier.name }}</h3>
              <p class="mt-2 flex items-baseline gap-x-1 text-brand-black">
                <span class="text-4xl font-semibold">{{ tier.priceMonthlyFull }}</span>
                <span class="text-sm font-medium">{{ tier.interval }}</span>
              </p>
              <p>
                {{ tier.descriptionFull }}
              </p>
              <a
                :href="tier.href"
                :aria-describedby="tier.id"
                :class="[
                  tier.mostPopular
                    ? 'bg-brand-blue text-white hover:bg-blue-700'
                    : 'text-brand-blue ring-2 ring-inset ring-blue-200 hover:ring-blue-300',
                  'mt-8 block rounded-md py-3 px-3 text-center text-md font-semibold leading-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue',
                ]"
                >{{ tier.buttonLabel }}
                <span class="animate-arrow">
                  <font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
                </span>
              </a>

              <ul role="list" class="mt-10 space-y-4 text-sm leading-6 text-brand-black">
                <li v-for="section in fullSections" :key="section.name">
                  <ul role="list" class="space-y-4">
                    <template v-for="feature in section.features">
                      <li :key="feature.name" v-if="feature.tiers[tier.name]" class="flex gap-x-3">
                        <CheckIcon class="h-6 w-5 flex-none text-blue-700" aria-hidden="true" />
                        <span>
                          {{ feature.name }}
                          {{ ' ' }}
                          <span
                            v-if="typeof feature.tiers[tier.name] === 'string'"
                            class="text-sm leading-6 text-brand-brown"
                            >({{ feature.tiers[tier.name] }})</span
                          >
                        </span>
                      </li>
                    </template>
                  </ul>
                </li>
              </ul>
            </section>
          </div>

          <!-- lg+ -->
          <div class="isolate mt-20 hidden lg:block" id="full-platform">
            <div class="relative -mx-8">
              <div v-if="tiers.some((tier) => tier.mostPopular)" class="absolute inset-x-4 inset-y-0 -z-10 flex">
                <div
                  class="flex w-1/4 px-4"
                  aria-hidden="true"
                  :style="{ marginLeft: `${(tiers.findIndex((tier) => tier.mostPopular) + 1) * 25}%` }"
                >
                  <div class="w-full rounded-t-xl border-x border-t border-brand-sand bg-brand-light-sand" />
                </div>
              </div>
              <table class="w-full table-fixed border-separate border-spacing-x-8 text-left">
                <caption class="sr-only">
                  Pricing plan comparison
                </caption>
                <colgroup>
                  <col class="w-1/4" />
                  <col class="w-1/4" />
                  <col class="w-1/4" />
                  <col class="w-1/4" />
                </colgroup>
                <thead>
                  <tr>
                    <td>
                      <nuxt-img
                        loading="lazy"
                        placeholder
                        class="w-[40px] align-middle -ml-1 -mr-3 inline-block  border-white border-4 rounded-3xl z-0 hover:scale-125 transition-all"
                        src="/images/pricing/badge-flows.svg"
                      />
                      <nuxt-img
                        loading="lazy"
                        placeholder
                        class="w-[40px] align-middle -mr-2 inline-block  border-white border-4 rounded-3xl z-10 hover:scale-125 transition-all"
                        src="/images/pricing/badge-dunning.svg"
                      />
                    </td>
                    <th v-for="tier in tiers" :key="tier.id" scope="col" class="px-6 pt-6 xl:px-8 xl:pt-8">
                      <div class="text-md font-semibold leading-7 text-brand-purple">{{ tier.name }}</div>
                    </th>
                  </tr>
                </thead>
                <tbody class="leading-relaxed">
                  <tr>
                    <th scope="row" class="align-top">
                      <h2 class="font-semibold text-2xl text-brand-black pb-2">
                        Full Platform
                        <a href="#interval" class="text-xl">
                          *
                        </a>
                      </h2>
                      <h3 class="font-medium text-brand-brown text-xl">
                        Comprehensive retention automation. Access to everything on our platform.
                      </h3>
                    </th>
                    <td v-for="tier in tiers" :key="tier.id" class="px-6 pt-2 xl:px-8">
                      <div class="flex items-baseline gap-x-1 text-brand-black">
                        <span class="text-4xl font-semibold">{{ tier.priceMonthlyFull }}</span>
                        <span class="text-sm font-medium leading-6">{{ tier.interval }}</span>
                      </div>
                      <p class="text-brand-brown text-sm">
                        {{ tier.descriptionFull }}
                      </p>
                      <a
                        :href="tier.href"
                        :class="[
                          tier.mostPopular
                            ? 'bg-brand-blue text-white hover:bg-blue-700'
                            : 'text-brand-blue ring-2 ring-inset ring-blue-200 hover:ring-blue-300',
                          'mt-8 block rounded-md py-3 px-3 text-center text-md font-semibold leading-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 cursor-pointer',
                        ]"
                      >
                        {{ tier.buttonLabel }}
                        <span class="animate-arrow">
                          <font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
                        </span>
                      </a>
                    </td>
                  </tr>
                  <template v-for="(section, sectionIdx) in fullSections">
                    <tr :key="section.name">
                      <th
                        scope="colgroup"
                        colspan="4"
                        :class="[
                          sectionIdx === 0 ? 'pt-8' : 'pt-16',
                          'pb-4 text-sm font-semibold leading-6 text-gray-900',
                        ]"
                      >
                        {{ section.name }}
                        <div class="absolute inset-x-8 mt-4 h-px bg-brand-sand" />
                      </th>
                    </tr>
                    <tr v-for="feature in section.features" :key="feature.name">
                      <th scope="row" class="py-4 text-sm font-medium leading-6 text-brand-black">
                        <div class="group relative w-max">
                          <span class="border-brand-brown cursor-default border-b-2 border-dotted">
                            {{ feature.name }}
                          </span>
                          <span
                            class="pointer-events-none absolute -top-8 -left-0 w-max opacity-0 transition-opacity group-hover:opacity-100 bg-brand-black rounded-md text-white font-medium px-2 py-1"
                          >
                            {{ feature.tooltip }}
                          </span>
                        </div>
                        <div class="absolute inset-x-8 mt-4 h-px bg-brand-sand" />
                      </th>
                      <td v-for="tier in tiers" :key="tier.id" class="px-6 py-4 xl:px-8 text-center">
                        <div
                          v-if="typeof feature.tiers[tier.name] === 'string'"
                          class="text-center text-sm leading-6 text-brand-brown"
                        >
                          {{ feature.tiers[tier.name] }}
                        </div>
                        <template v-else>
                          <!-- Check if the feature tier is true -->
                          <font-awesome-icon
                            v-if="feature.tiers[tier.name] === true"
                            :icon="['fas', 'check']"
                            class="w-5 h-5 inline-block mx-auto text-brand-green"
                          >
                          </font-awesome-icon>
                          <!-- Else, show nothing -->
                          <span class="sr-only"
                            >{{ feature.tiers[tier.name] === true ? 'Included' : 'Not included' }} in
                            {{ tier.name }}</span
                          >
                        </template>
                      </td>
                    </tr>
                  </template>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </template>

    <span id="interval"></span>


    <div class="mx-auto max-w-7xl pt-24">
      <p class="text-center">
        *All plans billed annually. Monthly plans available.
      </p>
    </div>

    <template>
      <div class="relative pt-20 bg-white mx-2 md:mx-8 lg:mx-0">
        <div class="hidden absolute top-0 inset-x-0 h-1/2 lg:block" aria-hidden="true" />
        <div class="max-w-7xl mx-auto bg-white lg:bg-transparent lg:px-8">
          <div class="lg:grid lg:grid-cols-12">
            <div class="relative z-10 lg:col-start-1 lg:row-start-1 lg:col-span-4 lg:py-16 lg:bg-transparent">
              <div class="absolute inset-x-0 h-1/2 lg:hidden" aria-hidden="true" />
              <div class="max-w-md mx-auto px-4 sm:max-w-xl sm:px-6 lg:max-w-none lg:p-0">
                <div class="">
                  <img
                    class="object-cover object-center translate-y-20"
                    src="~/static/images/brand/cta-flair.svg"
                    alt=""
                  />
                </div>
              </div>
            </div>

            <div
              class="relative bg-white lg:col-start-3 lg:row-start-1 lg:col-span-10 rounded-3xl lg:grid lg:grid-cols-10 lg:items-center border-brand-purple border-4 pt-24 py-12 md:py-20 mx-8 md:mx-0"
            >
              <div
                class="relative max-w-md mx-auto py-16 md:py-12 px-8 md:px-12 space-y-6 sm:max-w-3xl  lg:max-w-none lg:p-0 lg:col-start-4 lg:col-span-6"
              >
                <h2 class="text-2xl font-semibold text-brand-black" id="join-heading">
                  Grow your startup with Churnkey's Early Stage program.
                </h2>
                <p class="text-lg text-brand-brown">
                  Eligible startups get 90% off our entire platform, including the Voluntary Churn suite, Payment
                  Recovery, and access to AI tools. Get up to $7,500 in monthly Boosted Revenue and $2,000 in Recovered
                  Revenue.
                </p>
                <a
                  href="mailto:sales@churnkey.co?subject=Churnkey%20Startup%20Plan%20inquiry&body=Hey%2C%20we're%20a%20startup%20and%20we're%20interested%20in%20your%20Startup%20Plan.%20%0A%0AMy%20company%20is%20COMPANY%20and%20we%20DO%20THIS.%0A%0AThanks%2C%20looking%20forward%20to%20our%20conversation."
                  class="block w-full py-4 px-12 text-center bg-brand-blue border border-transparent rounded-md shadow-md text-base font-semibold text-white sm:inline-block sm:w-auto cursor-pointer"
                  >Apply Now</a
                >
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>

    <!-- Testimonial -->
    <section class="">
      <Testimonial image="/images/people/scott-headshot.jpg">
        The customer experience is unparalleled. Churnkey takes the time to understand our business, and the team goes
        out of its way to monitor our retention and offer recommendations whenever they see an opportunity to improve
        Cancel Flows or Payment Recovery.

        <template v-slot:author>
          Scott Meadows
        </template>
        <template v-slot:title>
          CEO, FastTranscripts.com
        </template>
      </Testimonial>
    </section>

    <logo-divider />

    <FeatureGrid />

    <logo-divider />

    <!-- Question -->
    <div class="container max-w-screen-xl text-center">
      <h2 class="text-3xl font-semibold text-center text-brand-black mb-4">
        What do our customers say after using Churnkey?
      </h2>
      <p class="text-2xl font-medium text-brand-brown">
        “We couldn't be more pleased with the outcome!”
      </p>
      <div class="rounded-lg shadow-md inline-block mx-auto my-6">
        <a
          href="/case-studies"
          class="inline-block text-center rounded-lg border border-transparent bg-brand-blue px-6 py-3 text-base font-semibold text-white"
          aria-describedby="tier-scale"
        >
          Read Customer Stories
          <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" /> </span>
        </a>
      </div>
    </div>
    <!-- Images Section -->
    <div class="mt-8">
      <div
        class="flex justify-center gap-0 py-4 font-semibold overflow-hidden text-lg"
        onclick="location.href='/case-studies';"
      >
        <div
          class="relative w-80 h-fit flex-none overflow-hidden rounded-xl bg-brand-yellow rounded-2xl p-8 rotate-2 hover:rotate-0 text-brand-black hover:scale-105 cursor-pointer transition-all"
        >
          "The results are immediate. We've been able to reliably reduce the number of users churning on our product.The
          product is constantly improving and the technical support is excellent."
        </div>

        <div
          class="relative w-80 h-fit flex-none -rotate-6 bg-brand-purple text-white rounded-2xl p-8 hover:scale-105 hover:rotate-0 cursor-pointer transition-all"
        >
          "I can confidently say that it has been an absolute game-changer for my business. With a jaw-dropping 1600%
          ROI from our subscription, Churnkey has exceeded our expectations and truly delivered on their promises."
        </div>
        <div
          class="relative w-80 mt-12 h-fit flex-none bg-[#2888A6] rotate-6 text-white rounded-2xl p-8 hover:scale-105 hover:rotate-0 cursor-pointer transition-all"
        >
          "Churnkey allows us to help our customers while giving me the headspace to focus on product, community, and
          growth."
        </div>
        <div
          class="relative w-80 h-fit flex-none bg-[#FFCD9C] -rotate-2 rounded-2xl p-8 hover:scale-105 hover:rotate-0 cursor-pointer transition-all"
        >
          "Churnkey’s retention platform is in a league of its own. Cancel flows and dunning are easy to setup,
          extremely effective for reducing churn, and constantly being improved to stay on the cutting edge of retention
          strategy."
        </div>
      </div>
    </div>

    <!-- Testimonial -->
    <section class="py-0">
      <div class="bg-white py-1 rounded-none md:rounded-2xl container max-w-5xl">
        <Testimonial image="/images/people/grant-headshot.png">
          No founder wants to think about failed payments or has the time to deal with them. Churnkey stepped up and did
          it for us — setting us up quickly and optimizing everything — so we could focus on what we love to do: ship
          fast and grow faster.

          <template v-slot:author>
            Grant Cooper
          </template>
          <template v-slot:title>
            Co-founder of Cometly
          </template>
        </Testimonial>
      </div>
    </section>

    <div class="container max-w-7xl pb-12 mt-8 md:mt-20 sm:pb-16 lg:pb-20">
      <h2 class="text-3xl text-brand-black font-semibold mb-4 text-center">Got questions?</h2>
      <div class="mt-6">
        <div class="md:grid grid-cols-2 gap-8 gap-y-8 space-y-8 md:space-y-0">
          <div class="my-2">
            <p class="text-lg font-semibold text-brand-black">
              What payment providers do you support?
            </p>

            <div class="text-base mt-4 text-brand-brown ">
              Stripe, Chargebee, Paddle, and Braintree. We're always adding more. Chat with us if you'd like to
              prioritize an integration.
            </div>
          </div>
          <div class="my-2">
            <p class="text-lg font-semibold text-brand-black">
              Can I cancel at any time?
            </p>

            <div class="text-base mt-4 text-brand-brown ">
              Correct. We don't lock you into a contract. You're in full control if you don't believe you're getting
              your money's worth.
            </div>
          </div>
          <div class="my-2">
            <p class="text-lg font-semibold text-brand-black">
              Will you help me set it up?
            </p>

            <div class="text-base mt-4 text-brand-brown ">
              Absolutely. We're quick to answer questions, and we'll even set up a call to walk you through the install.
              Many of our customers like us to be "on call" while they implement, even though a number of our customers
              have implemented Churnkey within 15-25 minutes.
            </div>
          </div>
          <div class="my-2">
            <p class="text-lg font-semibold text-brand-black">
              Can I talk with you about Churnkey now?
            </p>
            <div class="text-base mt-4 text-brand-brown ">
              Of course. Chat with us using the black button in the bottom right of this page.
            </div>
          </div>
          <div class="my-2">
            <p class="text-lg font-semibold text-brand-black">
              What does it take to implement?
            </p>
            <div class="text-base mt-4 text-brand-brown ">
              You can set Churnkey up in as little as 15 minutes (we've seen it happen). If you get fancier with
              segmentation or test environments, that adds a bit of overhead.
              <a class="text-brand-blue" href="https://docs.churnkey.co/installing-churnkey"
                >Check out our documentation</a
              >.
            </div>
          </div>
          <div class="my-2">
            <p class="text-lg font-semibold text-brand-black">
              How do you calculate pricing?
            </p>
            <div class="text-base mt-4 text-brand-brown ">
              We take into account factors such as your ARPA, cancellation volume, and more to ensure that we're
              delivering at least 5x ROI for you. Many customers experience ROI in the 10-20x range. If you're the rare
              account not seeing at least 5x ROI, we will adjust your pricing.
            </div>
          </div>
        </div>
      </div>
    </div>
    <logo-divider />
  </div>
</template>

<script>
import { format } from 'd3';
import CallToAction from '@/components/UI/CallToAction.vue';
import Testimonial from '@/components/UI/Testimonial.vue';
import LogoDivider from '@/components/UI/LogoDivider.vue';
import FeatureGrid from '@/components/UI/FeatureGrid.vue';

const meta = {
  title: `Churnkey Pricing | World-class retention automation, starting at $250 per month`,
  description: `Our all-in-one retention automation platform offers transparent pricing suitable for startups, high-volume subscription businesses and every business in between.`,
  image: 'https://churnkey.co/img/og-img-2024.jpg',
};

export default {
  name: 'Pricing',
  components: {
    CallToAction,
    Testimonial,
    LogoDivider,
    FeatureGrid,
  },
  data() {
    return {
      showMoreFeatures: false,
      tiers: [
        {
          name: 'Essentials',
          id: 'tier-Essentials',
          href: 'https://app.churnkey.co/register',
          buttonLabel: 'Start 14-Day Trial',
          priceMonthlyFull: '$650',
          priceMonthlyCf: '$400',
          priceMonthlyPr: '$250',
          descriptionFull: 'Get every retention automation basic in place quickly. See immediate churn reduction.',
          descriptionCf: 'For teams who want to improve voluntary churn and gather feedback quickly.',
          descriptionPr: 'For teams who want to recover payments quickly.',
          mostPopular: false,
          interval: '/ month',
        },
        {
          name: 'Scale',
          id: 'tier-Scale',
          href: '/schedule-a-demo/',
          buttonLabel: 'Get a Demo',
          priceMonthlyFull: '$1,900',
          priceMonthlyCf: '$1,200',
          priceMonthlyPr: '$700',
          descriptionFull: 'Automate voluntary and involuntary churn ops, get the deepest insights.',
          descriptionCf: 'Automate voluntary churn operations, get the deepest customer insights.',
          descriptionPr: 'Personalized Payment Recovery for high-volume businesses.',
          mostPopular: 'Unlimited',
          interval: '/ month',
        },
        {
          name: 'Enterprise',
          id: 'tier-Enterprise',
          href: '/schedule-a-demo/',
          buttonLabel: 'Get a Demo',
          priceMonthlyFull: 'Custom',
          priceMonthlyCf: 'Custom',
          priceMonthlyPr: 'Custom',
          descriptionFull: 'Industrial-strength payment and voluntary churn recovery. Full retention potential.',
          descriptionCf: "Unlock the full potential of Churnkey's voluntary churn platform.",
          descriptionPr: 'Industrial-strength payment recovery.',
          mostPopular: false,
          interval: '',
        },
      ],
      fullSections: [
        {
          name: '',
          features: [
            {
              name: 'Boosted Revenue',
              tooltip: 'Revenue you would have lost without Churnkey',
              tiers: { Essentials: 'Up to $7,500', Scale: 'Up to $25,000', Enterprise: '$100,000+' },
            },
            {
              name: 'Additional Boosted Revenue Blocks',
              tooltip: 'Peace of mind to maximize Boosted Revenue',
              tiers: {
                Essentials: '$200 per $10k Boosted Revenue',
                Scale: '$100 per $10k Boosted Revenue',
                Enterprise: '$50 per $10k Boosted Revenue',
              },
            },
            {
              name: 'Recovered Revenue',
              tooltip: 'Maximum revenue recovery per month',
              tiers: { Essentials: 'Up to $2,000', Scale: 'Up to $15,000', Enterprise: '$100,000+' },
            },
            {
              name: 'Additional Revenue Recovery Blocks',
              tooltip: 'Peace of mind to maximize revenue recovery',
              tiers: {
                Essentials: '$200 per $10k Recovered',
                Scale: '$100 per $10k Recovered',
                Enterprise: '$50 per $10k Recovered',
              },
            },
          ],
        },
        {
          name: 'Platform Capabilities',
          features: [
            {
              name: 'ROI Guarantee',
              tooltip: 'Peace of mind for your organization',
              tiers: { Enterprise: '10x with annual agreement' },
            },
            {
              name: 'Data API',
              tooltip: 'Run batch updates to third-party systems and more intensive analytical queries',
              tiers: { Scale: true, Enterprise: true },
            },
            {
              name: 'Custom Integrations',
              tooltip: 'Integrate your bespoke billing systems with ours easily',
              tiers: { Enterprise: true },
            },
          ],
        },
      ],
      cfSections: [
        {
          name: '',
          features: [
            {
              name: 'Boosted Revenue',
              tooltip: 'Revenue you would have lost without Churnkey',
              tiers: { Essentials: 'Up to $7,500', Scale: 'Up to $25,000', Enterprise: '$100,000+' },
            },
            {
              name: 'Additional Boosted Revenue Blocks',
              tooltip: 'Peace of mind to maximize Boosted Revenue',
              tiers: {
                Essentials: '$200 per $10k Boosted Revenue',
                Scale: '$100 per $10k Boosted Revenue',
                Enterprise: '$50 per $10k Boosted Revenue',
              },
            },
          ],
        },
        {
          name: 'Capabilities',
          features: [
            {
              name: 'Cancel Flows',
              tooltip: 'Personalized experiences for unique customer segments',
              tiers: { Essentials: 'Up to 3', Scale: 'Unlimited', Enterprise: 'Unlimited' },
            },
            {
              name: 'Offer Types',
              tooltip: 'Pauses, discounts, plan changes, redirects, live chat, trial extensions, and more...',
              tiers: { Essentials: 'Up to 7', Scale: 'Up to 7', Enterprise: 'All, Plus Custom Offers' },
            },
            {
              name: 'Customer Sessions',
              tooltip: 'Unique customer flow sessions per month',
              tiers: { Essentials: 'up to 150', Scale: 'Up to 500', Enterprise: 'Unlimited' },
            },
            {
              name: 'Custom Attributes',
              tooltip: 'Key value metrics you can use to target, entice, and speak to customers...',
              tiers: { Essentials: 'Up to 3', Scale: 'Unlimited', Enterprise: 'Unlimited' },
            },
            {
              name: 'Reactivation Campaigns',
              tooltip: 'Recurring and one-off targeted customer win-back campaigns',
              tiers: { Essentials: 'Unlimited', Scale: 'Unlimited', Enterprise: 'Unlimited' },
            },
            {
              name: 'A/B Testing',
              tooltip: 'Statistically-significant Cancel Flow tests for customer segments',
              tiers: { Scale: 'Unlimited', Enterprise: 'Unlimited' },
            },
            {
              name: 'Feedback AI ✨',
              tooltip: 'Unify unstructured customer feedback and empower teams to track customer trends',
              tiers: { Essentials: 'Available', Scale: 'Available', Enterprise: true },
            },
            {
              name: 'Custom Integrations',
              tooltip: 'Integrate your bespoke billing systems with ours easily',
              tiers: { Scale: false, Enterprise: true },
            },
            {
              name: 'Churnkey Trust Badges',
              tooltip: 'Verified badges that enhance customer trust',
              tiers: { Essentials: true, Scale: true, Enterprise: 'Optional' },
            },
            {
              name: 'ROI Guarantee',
              tooltip: 'Peace of mind for your organization',
              tiers: { Essentials: false, Scale: false, Enterprise: '10x with annual agreement' },
            },
          ],
        },
      ],
      prSections: [
        {
          name: '',
          features: [
            {
              name: 'Recovered Revenue',
              tooltip: 'Maximum revenue recovery per month',
              tiers: { Essentials: 'Up to $2,000', Scale: 'Up to $15,000', Enterprise: '$100,000+' },
            },
            {
              name: 'Additional Revenue Recovery Blocks',
              tooltip: 'Peace of mind to maximize revenue recovery',
              tiers: {
                Essentials: '$200 per $10k Recovered',
                Scale: '$100 per $10k Recovered',
                Enterprise: '$50 per $10k Recovered',
              },
            },
          ],
        },
        {
          name: 'Capabilities',
          features: [
            {
              name: 'Precision Retries',
              tooltip: 'Elite retries tuned to your business data',
              tiers: { Essentials: 'Unlimited', Scale: 'Unlimited', Enterprise: 'Unlimited' },
            },
            {
              name: 'Recovery Offers',
              tooltip: 'Entice card updates with personalized offers',
              tiers: { Essentials: 'Unlimited', Scale: 'Unlimited', Enterprise: 'Unlimited' },
            },
            {
              name: 'In-App Payment Recovery Wall',
              tooltip: 'Block product access with ease if payments delinquent',
              tiers: { Essentials: true, Scale: true, Enterprise: true },
            },
            {
              name: 'Campaign Segments',
              tooltip: 'Personalized recovery outreach made easy',
              tiers: { Essentials: 'Up to 2', Scale: 'Unlimited', Enterprise: 'Unlimited' },
            },
            {
              name: 'Custom Integrations',
              tooltip: 'Integrate your bespoke billing systems with ours easily',
              tiers: { Scale: false, Enterprise: true },
            },
            {
              name: 'Churnkey Trust Badges',
              tooltip: 'Unobtrusive Churnkey branded badges that enhance customer trust',
              tiers: { Essentials: true, Scale: true, Enterprise: 'Optional' },
            },
            {
              name: 'ROI Guarantee',
              tooltip: 'Peace of mind for your organization',
              tiers: { Essentials: false, Scale: false, Enterprise: '10x with annual agreement' },
            },
          ],
        },
      ],
    };
  },
  methods: {
    getLinkText(tier) {
      return tier.name === 'Essentials' ? 'Start 14-Day Free Trial' : 'Get a Demo';
    },
  },
  head() {
    return {
      title: meta.title,
      meta: [
        {
          hid: 'description',
          name: 'description',
          content: meta.description,
        },
        // Open Graph
        { hid: 'og:image', property: 'og:image', content: meta.image },
        { hid: 'og:title', property: 'og:title', content: meta.title },

        {
          hid: 'og:description',
          property: 'og:description',
          content: meta.description,
        },
        // Twitter Card
        { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
        { hid: 'twitter:title', name: 'twitter:title', content: meta.title },
        { hid: 'twitter:description', name: 'twitter:description', content: meta.description },
        { hid: 'twitter:image', name: 'twitter:image', content: meta.image },
      ],
    };
  },
};
</script>
