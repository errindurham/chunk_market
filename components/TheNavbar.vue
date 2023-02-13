<template>
  <nav
    role="navigation"
    aria-label="main navigation"
    :class="!showMenu ? 'sticky top-0 z-50' : 'sticky top-0 z-override-intercom'"
  >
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
            <el-popover placement="bottom" v-model="showFeatures">
              <Features class="mt-8" />

              <a
                class="cursor-pointer items-center text-sm font-semibold text-gray-700 hover:text-gray-900 focus:outline-none focus:text-gray-900 transition ease-in-out duration-150"
                slot="reference"
              >
                How It Works
                <font-awesome-icon :icon="['fas', 'chevron-down']" size="sm" class="ml-1" />
              </a>
            </el-popover>

            <nuxt-link
              to="/case-studies"
              class="items-center text-sm font-semibold text-gray-700 hover:text-gray-900 focus:outline-none focus:text-gray-900 transition ease-in-out duration-150"
            >
              Customers
            </nuxt-link>

            <nuxt-link
              to="/pricing"
              class="items-center text-sm font-semibold text-gray-700 hover:text-gray-900 focus:outline-none focus:text-gray-900 transition ease-in-out duration-150"
            >
              Pricing
            </nuxt-link>

            <nuxt-link
              to="https://churnkey.co/blog/"
              class="items-center text-sm font-semibold text-gray-700 hover:text-gray-900 focus:outline-none focus:text-gray-900 transition ease-in-out duration-150"
            >
              Blog
            </nuxt-link>

            <!-- 
           <el-popover placement="bottom" v-model="showResources">
              <div class="md:grid grid-cols-1 text-left">
                <div class="m-2 flex justify-start items-center  group">
                  <a href="https://docs.churnkey.co" class="flex items-center ">
                    <span class="text-md font-semibold text-gray-700 group-hover:text-brand-blue">Documentation</span>
                  </a>
                </div>
                <div class="m-2 flex justify-start items-center group">
                  <nuxt-link to="/white-papers/turn-voluntary-churn-growth-lever-report" class="flex items-center">
                    <span class="text-md font-semibold text-gray-700 group-hover:text-brand-blue">
                      White Paper: Turn Churn Into a Growth Lever
                    </span>
                  </nuxt-link>
                </div>
                <div class="m-2 flex justify-start items-center group">
                  <nuxt-link to="/churn-audit" class="flex items-center">
                    <span class="text-md font-semibold text-gray-700 group-hover:text-brand-blue">
                      <span class="text-brand-blue">Free</span> Churn Audit
                    </span>
                  </nuxt-link>
                </div>
                <div class="m-2 flex justify-start items-center group">
                  <nuxt-link to="/saas-churn-calculator" class="flex items-center">
                    <span class="text-md font-semibold text-gray-700 group-hover:text-brand-blue">
                      Churn Calculator
                    </span>
                  </nuxt-link>
                </div>
                <div class="m-2 flex justify-start items-center group">
                  <nuxt-link to="/growth-ceiling-calculator" class="flex items-center">
                    <span class="text-md font-semibold text-gray-700 group-hover:text-brand-blue">
                      Growth Ceiling Calculator
                    </span>
                  </nuxt-link>
                </div>
              </div>
              <a
                class="cursor-pointer items-center text-sm font-semibold text-gray-700 hover:text-gray-900 focus:outline-none focus:text-gray-900 transition ease-in-out duration-150"
                slot="reference"
              >
                More
                <font-awesome-icon :icon="['fas', 'chevron-down']" size="sm" class="ml-1" />
              </a>
            </el-popover>
            -->

            <a
              href="https://app.churnkey.co/login"
              class="items-center text-sm font-semibold text-gray-700 hover:text-gray-900 focus:outline-none focus:text-gray-900 transition ease-in-out duration-150"
            >
              Sign In
            </a>

            <div class="rounded-md whitespace-nowrap">
              <a
                href="https://app.churnkey.co/register"
                rel="nofollow"
                class="px-5 py-2 text-sm font-semibold rounded-md text-white bg-brand-blue hover:opacity-90 w-full"
              >
                Get Started
              </a>
            </div>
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
                      <p class="text-sm font-semibold text-brand-soft-white mb-4">Product</p>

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
                        to="/feature/dunning"
                        class="-m-3 p-3 mb-2 mt-6 flex items-center space-x-3 rounded-md hover:bg-gray-500 transition ease-in-out duration-150"
                      >
                        <div class="text-base leading-6 font-medium text-brand-sand">
                          Payment Recovery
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
                      <p class="text-sm font-semibold text-brand-soft-white mb-4">More</p>
                      <nuxt-link
                        to="/pricing"
                        class="-m-3 p-3 mb-2 flex items-center space-x-3 rounded-md hover:bg-gray-500 transition ease-in-out duration-150"
                      >
                        <div class="text-base leading-6 font-medium text-brand-sand">
                          Pricing
                        </div>
                      </nuxt-link>
                      <nuxt-link
                        to="https://churnkey.co/blog/"
                        class="-m-3 p-3 mb-2 flex items-center space-x-3 rounded-md hover:bg-gray-500 transition ease-in-out duration-150"
                      >
                        <div class="text-base leading-6 font-medium text-brand-sand">
                          Blog
                        </div>
                      </nuxt-link>
                      <a
                        href="https://docs.churnkey.co"
                        class="-m-3 p-3 pr-0 mb-2 flex items-center text-base leading-6 font-medium text-brand-sand space-x-3 rounded-md hover:bg-gray-500 transition ease-in-out duration-150"
                      >
                        <span class="">Documentation</span>
                      </a>
                    </div>
                  </nav>
                </div>
              </div>
              <div class="pb-6 px-8 space-y-4">
                <div class="space-y-2 flex flex-col justify-center items-center w-full">
                  <div class="rounded-lg w-full">
                    <a
                      href="https://app.churnkey.co/register"
                      rel="nofollow"
                      class="inline-flex justify-center items-center px-4 py-4 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-brand-blue hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 w-full"
                    >
                      Start Now <font-awesome-icon :icon="['fas', 'arrow-right']" size="sm" class="ml-2" />
                    </a>
                  </div>
                  <div class="rounded-lg w-full">
                    <a
                      v-if="true"
                      href="https://app.churnkey.co/login"
                      rel="nofollow"
                      class="inline-flex justify-center items-center px-4 py-4 border-4 border-brand-soft-white hover:border-gray-500 text-base font-medium rounded-md shadow-sm text-white  focus:outline-none focus:ring-2 ring-offset-2 focus:ring-indigo-500 w-full"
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
export default {
  name: 'TheNavbar',

  components: {
    Features,
  },

  data() {
    return {
      showMenu: false,
      showFeatures: false,
      showResources: false,
    };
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
