<template>
  <nav
    role="navigation"
    aria-label="main navigation"
    :class="!showMenu ? 'sticky top-0 z-50 border-b-2 border-brand-sand' : 'sticky top-0 z-override-intercom'"
  >
    <div v-if="!hideDiv" class="flex items-center gap-x-6 bg-brand-green px-6 py-3 sm:px-3.5 sm:before:flex-1">
      <p class="text-sm leading-6 text-white">
        <a href="/churn-metrics" class="text-white font-semibold">
          <strong class="font-semibold uppercase tracking-widest">🚀 Announcing</strong>
          <svg viewBox="0 0 2 2" class="mx-2 inline h-0.5 w-0.5 fill-current" aria-hidden="true">
            <circle cx="1" cy="1" r="1" />
          </svg>
          Free churn metrics&nbsp;
          <span aria-hidden="true" class="animate-arrow">&rarr;</span>
        </a>
      </p>
      <div class="flex flex-1 justify-end"></div>
    </div>

    <div class="relative" :class="[$route.path.includes('pricing') ? 'bg-white' : 'bg-white']">
      <div class="max-w-screen-2xl mx-auto px-4 sm:px-6">
        <div class="flex justify-between items-center py-6 md:space-x-10">
          <div class="lg:w-0 lg:flex-1">
            <nuxt-link to="/" class="flex items-center cursor-pointer">
              <img :src="require(`~/assets/images/brand/ck-logo-22.svg`)" class="h-8 w-auto" alt="Churnkey" />
            </nuxt-link>
          </div>
          <div class="-mr-2 -my-2 md:hidden ">
            <button
              v-show="!showMenu"
              @click="showMenu = true"
              type="button"
              class="inline-flex items-center justify-center p-2 rounded-md text-brand-brown hover:text-brand-blue hover:bg-gray-100 focus:outline-none focus:bg-gray-100 focus:text-brand-black transition duration-100 ease-in-out"
            >
              <!-- Heroicon name: menu -->
              <svg
                class="h-8 w-8"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
          <nav class="hidden md:flex space-x-10 items-center">
            <el-popover placement="bottom" v-model="showFeatures" trigger="hover">
              <Features class="mt-8" />

              <a
                class="cursor-pointer items-center text-sm font-semibold text-gray-700 hover:text-gray-900 focus:outline-none focus:text-gray-900 transition ease-in-out duration-150"
                slot="reference"
              >
                Products
                <font-awesome-icon :icon="['fas', 'chevron-down']" size="sm" class="ml-1" />
              </a>
            </el-popover>

            <el-popover placement="bottom" v-model="showResources" trigger="hover">
              <Resources class="mt-8" />

              <a
                class="cursor-pointer items-center text-sm font-semibold text-gray-700 hover:text-gray-900 focus:outline-none focus:text-gray-900 transition ease-in-out duration-150"
                slot="reference"
              >
                Resources
                <font-awesome-icon :icon="['fas', 'chevron-down']" size="sm" class="ml-1" />
              </a>
            </el-popover>

            <a
              href="/pricing/"
              class="items-center text-sm font-semibold text-gray-700 hover:text-gray-900 focus:outline-none focus:text-gray-900 transition ease-in-out duration-150"
            >
              Pricing &amp; Sign Up
            </a>

            <a
              href="https://app.churnkey.co/login"
              class="items-center text-sm font-semibold text-gray-700 hover:text-gray-900 focus:outline-none focus:text-gray-900 transition ease-in-out duration-150"
            >
              Sign In
            </a>

            <a
              href="/schedule-a-demo/"
              rel="nofollow"
              class="px-5 py-2 text-sm font-semibold rounded-md text-white bg-brand-blue hover:opacity-90"
            >
              Get a Demo
            </a>
          </nav>
        </div>
      </div>

      <!--
    Mobile menu, show/hide based on mobile menu state.

    Entering: "duration-200 ease-out"
      From: "opacity-0 scale-95"
      To: "opacity-100 scale-100"
    Leaving: "duration-100 ease-in"
      From: "opacity-100 scale-100"
      To: "opacity-0 scale-95"
  -->
      <transition
        enter-active-class="transition ease-out duration-100 transform"
        enter-class="opacity-0 scale-95"
        enter-to-class="opacity-100 scale-100"
        leave-active-class="transition ease-in duration-75 transform"
        leave-class="opacity-100 scale-100"
        leave-to-class="opacity-0 scale-95"
      >
        <div
          v-show="showMenu"
          class="fixed top-0 inset-x-0 p-2 transition transform origin-top-right md:hidden overflow-y-auto max-h-full"
        >
          <div class="rounded-lg">
            <div class="rounded-lg ring-1 ring-black ring-opacity-5 bg-brand-black ">
              <div class="pt-5 pb-2 space-y-6">
                <div class="flex items-center justify-between border-b-2 border-brand-light-grey px-5 pb-4">
                  <div>
                    <nuxt-link to="/" class="flex items-center ">
                      <img
                        :src="require(`~/assets/images/brand/ck-logo-ondark-22.svg`)"
                        class="h-8 w-auto"
                        alt="Churnkey"
                      />
                    </nuxt-link>
                  </div>
                  <div class="-mr-2">
                    <button
                      type="button"
                      v-show="showMenu"
                      @click="showMenu = false"
                      class="inline-flex items-center justify-center p-2 rounded-md text-white hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 focus:text-gray-500 transition duration-150 ease-in-out"
                    >
                      <!-- Heroicon name: x -->
                      <svg
                        class="h-7 w-7"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="4"
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
                <div class="px-8">
                  <nav class="grid grid-cols-2 gap-x-5 gap-y-4 grid-flow-row">
                    <div>
                      <p class="text-sm font-semibold text-brand-purple mb-4 uppercase tracking-widest">Our Product</p>

                      <nuxt-link
                        to="/feature/cancel-flows"
                        class="-m-3 p-3 mb-2 flex items-center space-x-3 rounded-md hover:bg-gray-500 transition ease-in-out duration-150"
                      >
                        <div class="text-base leading-6 font-medium text-brand-sand">
                          Cancel Flows
                        </div>
                      </nuxt-link>

                      <nuxt-link
                        to="/feature/cancellation-insights"
                        class="-m-3 p-3 mb-2 flex items-center space-x-3 rounded-md hover:bg-gray-500 transition ease-in-out duration-150"
                      >
                        <div class="text-base leading-6 font-medium text-brand-sand">
                          Powerful Metrics
                        </div>
                      </nuxt-link>

                      <nuxt-link
                        to="/feature/customer-timelines"
                        class="-m-3 p-3 mb-2 flex items-center space-x-3 rounded-md hover:bg-gray-500 transition ease-in-out duration-150"
                      >
                        <div class="text-base leading-6 font-medium text-brand-sand">
                          Customer Timelines
                        </div>
                      </nuxt-link>

                      <nuxt-link
                        to="/feature/managed-accounts"
                        class="-m-3 p-3 mb-2 flex items-center space-x-3 rounded-md hover:bg-gray-500 transition ease-in-out duration-150"
                      >
                        <div class="text-base leading-6 font-medium text-brand-sand">
                          Managed For You
                        </div>
                      </nuxt-link>
                    </div>

                    <div>
                      <nuxt-link
                        to="/feature/payment-recovery/dunning-campaigns/"
                        class="-m-3 p-3 mb-2 mt-6 flex items-center space-x-3 rounded-md hover:bg-gray-500 transition ease-in-out duration-150"
                      >
                        <div class="text-base leading-6 font-medium text-brand-sand">
                          Payment Recovery
                        </div>
                      </nuxt-link>

                      <nuxt-link
                        to="/feature/payment-recovery/payment-retries/"
                        class="-m-3 p-3 mb-2 mt-6 flex items-center space-x-3 rounded-md hover:bg-gray-500 transition ease-in-out duration-150"
                      >
                        <div class="text-base leading-6 font-medium text-brand-sand">
                          Payment Retries
                        </div>
                      </nuxt-link>

                      <nuxt-link
                        to="/feature/customer-insights-ai"
                        class="-m-3 p-3 mb-2 flex items-center space-x-3 rounded-md hover:bg-gray-500 transition ease-in-out duration-150"
                      >
                        <div class="text-base leading-6 font-medium text-brand-sand">
                          Insights AI
                        </div>
                      </nuxt-link>

                      <nuxt-link
                        to="/integrations/"
                        class="-m-3 p-3 mb-2 flex items-center space-x-3 rounded-md hover:bg-gray-500 transition ease-in-out duration-150"
                      >
                        <div class="text-base leading-6 font-medium text-brand-sand">
                          Integrations
                        </div>
                      </nuxt-link>
                    </div>
                    <div>
                      <p class="text-sm font-semibold text-brand-purple mb-4 uppercase tracking-widest">Resources</p>
                      <a
                        href="https://churnkey.co/resources/"
                        class="-m-3 p-3 mb-2 flex items-center space-x-3 rounded-md hover:bg-gray-500 transition ease-in-out duration-150"
                      >
                        <div class="text-base leading-6 font-medium text-brand-sand">
                          Free Resources
                        </div>
                      </a>
                      <a
                        href="https://churnkey.co/blog/"
                        class="-m-3 p-3 mb-2 flex items-center space-x-3 rounded-md hover:bg-gray-500 transition ease-in-out duration-150"
                      >
                        <div class="text-base leading-6 font-medium text-brand-sand">
                          Churnkey Blog
                        </div>
                      </a>
                      <nuxt-link
                        to="/case-studies/"
                        class="-m-3 p-3 mb-2 flex items-center space-x-3 rounded-md hover:bg-gray-500 transition ease-in-out duration-150"
                      >
                        <div class="text-base leading-6 font-medium text-brand-sand">
                          Case Studies
                        </div>
                      </nuxt-link>
                    </div>
                    <div>
                      <a
                        href="https://docs.churnkey.co"
                        class="-m-3 p-3 mb-2 mt-6  flex items-center text-base leading-6 font-medium text-brand-sand space-x-3 rounded-md hover:bg-gray-500 transition ease-in-out duration-150"
                      >
                        <span class="">Developer Docs</span>
                      </a>

                      <nuxt-link
                        to="/integrations/"
                        class="-m-3 p-3 mb-2 flex items-center space-x-3 rounded-md hover:bg-gray-500 transition ease-in-out duration-150"
                      >
                        <div class="text-base leading-6 font-medium text-brand-sand">
                          Integrations
                        </div>
                      </nuxt-link>
                    </div>
                  </nav>
                </div>
              </div>
              <div class="pb-6 px-8 space-y-4">
                <div class="space-y-2 flex flex-col justify-center items-center w-full">
                  <div class="rounded-lg w-full">
                    <a
                      href="/schedule-a-demo/"
                      rel="nofollow"
                      class="inline-flex justify-center items-center px-4 py-4 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-brand-blue hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:text-brand-blue w-full"
                    >
                      Get a Demo <font-awesome-icon :icon="['fas', 'arrow-right']" size="sm" class="ml-2" />
                    </a>
                  </div>
                  <div class=" w-full">
                    <a
                      v-if="true"
                      href="/pricing/"
                      rel="nofollow"
                      class="inline-flex justify-center items-center px-4 py-4 border-4 border-brand-soft-white hover:border-gray-500 text-base font-medium rounded-md shadow-sm text-white focus:outline-none focus:ring-2 ring-offset-2 focus:text-brand-blue w-full"
                    >
                      Pricing &amp; Sign Up <font-awesome-icon :icon="['fas', 'arrow-right']" size="sm" class="ml-2" />
                    </a>
                  </div>
                  <div class=" w-full">
                    <a
                      v-if="true"
                      href="https://app.churnkey.co/login"
                      rel="nofollow"
                      class="inline-flex justify-center items-center px-4 py-4 border-4 border-brand-soft-white hover:border-gray-500 text-base font-medium rounded-md shadow-sm text-white focus:outline-none focus:ring-2 ring-offset-2 focus:text-brand-blue w-full"
                    >
                      Sign In <font-awesome-icon :icon="['fas', 'arrow-right']" size="sm" class="ml-2" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </transition>
    </div>
  </nav>
</template>

<script>
import Features from '@/components/UI/Features.vue';
import Resources from '@/components/UI/Resources.vue';
export default {
  name: 'TheNavbar',

  components: {
    Features,
    Resources,
  },

  data() {
    return {
      showMenu: false,
      showFeatures: false,
      showResources: false,
    };
  },
  computed: {
    hideDiv() {
      // Check the route path or name to determine if the div should be hidden
      return this.$route.path === '/churn-metrics' || this.$route.path === '/pricing/';
    },
  },

  watch: {
    $route() {
      this.showMenu = false;
      this.showFeatures = false;
      this.showResources = false;
    },
  },
};
</script>

<style>
.el-popover {
  border-radius: 1em !important;
}
</style>
