<template>
  <nav
    role="navigation"
    aria-label="main navigation"
    :class="!showMenu ? 'sticky top-0 z-50' : 'sticky top-0 z-override-intercom'"
  >
    <div class="relative" :class="[$route.path.includes('pricing') ? 'bg-white' : 'bg-brand-sand']">
      <div class="max-w-screen-2xl mx-auto px-4 sm:px-6">
        <div class="flex justify-between items-center py-6 md:space-x-10">
          <div class="lg:w-0 lg:flex-1">
            <nuxt-link to="/" class="flex items-center cursor-pointer">
              <img :src="require(`~/assets/images/brand/ck-logo-22.svg`)" class="h-10 w-auto" alt="Churnkey" />
            </nuxt-link>
          </div>
          <div class="-mr-2 -my-2 md:hidden ">
            <button
              v-show="!showMenu"
              @click="showMenu = true"
              type="button"
              class="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-100 focus:outline-none focus:bg-gray-100 focus:text-gray-500 transition duration-150 ease-in-out"
            >
              <!-- Heroicon name: menu -->
              <svg
                class="h-6 w-6"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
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
                Product
                <font-awesome-icon :icon="['fas', 'chevron-down']" size="sm" class="ml-1" />
              </a>
            </el-popover>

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
                Resources
                <font-awesome-icon :icon="['fas', 'chevron-down']" size="sm" class="ml-1" />
              </a>
            </el-popover>

            <a
              href="https://drive.google.com/drive/u/1/folders/1CfIdxxbjTD3T_ZhURbb89fH4P0rqkQkF"
              target="blank"
              rel="nofollow"
              class="items-center text-sm font-semibold text-gray-700 hover:text-gray-900 focus:outline-none focus:text-gray-900 transition ease-in-out duration-150"
            >
              Case Studies
            </a>

            <nuxt-link
              to="/pricing"
              class="items-center text-sm font-semibold text-gray-700 hover:text-gray-900 focus:outline-none focus:text-gray-900 transition ease-in-out duration-150"
            >
              Pricing
            </nuxt-link>

            <nuxt-link
              to="/blog"
              class="items-center text-sm font-semibold text-gray-700 hover:text-gray-900 focus:outline-none focus:text-gray-900 transition ease-in-out duration-150"
            >
              Blog
            </nuxt-link>

            <nuxt-link
              to="/login"
              class="items-center text-sm font-semibold text-gray-700 hover:text-gray-900 focus:outline-none focus:text-gray-900 transition ease-in-out duration-150"
            >
              Sign In
            </nuxt-link>

            <div class="rounded-md whitespace-nowrap">
              <a
                href="https://app.churnkey.co/register"
                rel="nofollow"
                class="px-5 py-2 text-sm font-semibold rounded-md text-white bg-brand-blue hover:opacity-90 w-full"
              >
                Sign Up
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
          <div class="rounded-lg shadow-lg">
            <div class="rounded-lg ring-1 ring-black ring-opacity-5 bg-brand-black ">
              <div class="pt-5 pb-6 space-y-6">
                <div class="flex items-center justify-between border-b-2 border-brand-light-grey px-5 pb-4">
                  <div>
                    <nuxt-link to="/" class="flex items-center ">
                      <img
                        :src="require(`~/assets/images/brand/ck-logo-on-dark.svg`)"
                        class="h-10 w-auto"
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
                  <nav class="grid grid-cols-2 gap-x-5 gap-y-8 grid-flow-row">
                    <div>
                      <p class="text-sm font-semibold text-brand-soft-white mb-4">Product</p>

                      <nuxt-link
                        to="/feature/customer-segmentation"
                        class="-m-3 p-3 mb-2 flex items-center space-x-3 rounded-md hover:bg-gray-500 transition ease-in-out duration-150"
                      >
                        <div class="text-base leading-6 font-medium text-brand-sand">
                          Segments
                        </div>
                      </nuxt-link>

                      <nuxt-link
                        to="/feature/cancellation-insights"
                        class="-m-3 p-3 mb-2 flex items-center space-x-3 rounded-md hover:bg-gray-500 transition ease-in-out duration-150"
                      >
                        <div class="text-base leading-6 font-medium text-brand-sand">
                          Customer Insights
                        </div>
                      </nuxt-link>

                      <nuxt-link
                        to="/feature/dynamic-offers"
                        class="-m-3 p-3 mb-2 flex items-center space-x-3 rounded-md hover:bg-gray-500 transition ease-in-out duration-150"
                      >
                        <div class="text-base leading-6 font-medium text-brand-sand">
                          Dynamic Offers
                        </div>
                      </nuxt-link>

                      <nuxt-link
                        to="/feature/webhooks"
                        class="-m-3 p-3 mb-2 flex items-center space-x-3 rounded-md hover:bg-gray-500 transition ease-in-out duration-150"
                      >
                        <div class="text-base leading-6 font-medium text-brand-sand">
                          Webhooks
                        </div>
                      </nuxt-link>
                    </div>

                    <div>
                      <nuxt-link
                        to="/feature/session-recordings"
                        class="-m-3 p-3 mt-6 mb-2 flex items-center space-x-3 rounded-md hover:bg-gray-500 transition ease-in-out duration-150"
                      >
                        <div class="text-base leading-6 font-medium text-brand-sand">
                          Session Recordings
                        </div>
                      </nuxt-link>

                      <nuxt-link
                        to="/feature/subscription-pauses"
                        class="-m-3 p-3 mb-2 flex items-center space-x-3 rounded-md hover:bg-gray-500 transition ease-in-out duration-150"
                      >
                        <div class="text-base leading-6 font-medium text-brand-sand">
                          Subscription Pauses
                        </div>
                      </nuxt-link>

                      <nuxt-link
                        to="/feature/no-code-editor"
                        class="-m-3 p-3 mb-2 flex items-center space-x-3 rounded-md hover:bg-gray-500 transition ease-in-out duration-150"
                      >
                        <div class="text-base leading-6 font-medium text-brand-sand">
                          No-Code Editing
                        </div>
                      </nuxt-link>

                      <nuxt-link
                        to="/feature/integrations"
                        class="-m-3 p-3 mb-2 flex items-center space-x-3 rounded-md hover:bg-gray-500 transition ease-in-out duration-150"
                      >
                        <div class="text-base leading-6 font-medium text-brand-sand">
                          Integrations
                        </div>
                      </nuxt-link>
                    </div>
                    <div>
                      <p class="text-sm font-semibold text-brand-soft-white mb-4">Resources</p>
                      <a
                        href="https://docs.churnkey.co"
                        class="-m-3 p-3 pr-0 mb-2 flex items-center text-base leading-6 font-medium text-brand-sand space-x-3 rounded-md hover:bg-gray-500 transition ease-in-out duration-150"
                      >
                        <span class="">Documentation</span>
                      </a>
                      <nuxt-link
                        to="/saas-churn-calculator"
                        class=" -m-3 p-3 pr-0 mb-2 flex items-center space-x-2 text-base leading-6 font-medium text-brand-sand rounded-md hover:bg-gray-500 transition ease-in-out duration-150"
                      >
                        <span class="-">Churn Calculator</span>
                      </nuxt-link>

                      <nuxt-link
                        to="/growth-ceiling-calculator"
                        class=" -m-3 p-3 pr-0 mb-2 flex items-center space-x-2 text-base leading-6 font-medium text-brand-sand rounded-md hover:bg-gray-500 transition ease-in-out duration-150"
                      >
                        <span>
                          Growth Ceiling Calculator
                        </span>
                      </nuxt-link>

                      <nuxt-link
                        to="/churn-audit"
                        class="-m-3 p-3 mb-2 flex items-center space-x-2 rounded-md hover:bg-gray-500 transition ease-in-out duration-150"
                      >
                        <div class="text-base leading-6 font-medium text-brand-sand">
                          FREE SaaS Churn Audit
                        </div>
                      </nuxt-link>
                    </div>
                    <div>
                      <p class="text-sm font-semibold text-brand-soft-white mb-4">More</p>
                      <a
                        href="https://drive.google.com/drive/u/1/folders/1CfIdxxbjTD3T_ZhURbb89fH4P0rqkQkF"
                        target="blank"
                        rel="nofollow"
                        class="text-base leading-6 font-medium text-brand-sand -m-3 p-3 mb-2 flex items-center space-x-3 rounded-md hover:bg-gray-500 transition ease-in-out duration-150"
                      >
                        Case Studies
                      </a>
                      <a
                        href="/white-papers/turn-voluntary-churn-growth-lever-report"
                        target="blank"
                        rel="nofollow"
                        class="text-base leading-6 font-medium text-brand-sand -m-3 p-3 mb-2 flex items-center space-x-3 rounded-md hover:bg-gray-500 transition ease-in-out duration-150"
                      >
                        2022 Industry Churn Report
                      </a>
                      <nuxt-link
                        to="/blog"
                        class="-m-3 p-3 mb-2 flex items-center space-x-3 rounded-md hover:bg-gray-500 transition ease-in-out duration-150"
                      >
                        <div class="text-base leading-6 font-medium text-brand-sand">
                          Blog
                        </div>
                      </nuxt-link>
                      <nuxt-link
                        to="/pricing"
                        class="-m-3 p-3 mb-2 flex items-center space-x-3 rounded-md hover:bg-gray-500 transition ease-in-out duration-150"
                      >
                        <div class="text-base leading-6 font-medium text-brand-sand">
                          Pricing
                        </div>
                      </nuxt-link>
                    </div>
                  </nav>
                </div>
              </div>
              <div class="py-6 px-8 space-y-6">
                <div class="space-y-6 flex flex-col justify-center items-center w-full">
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
                  <div class="rounded-lg w-full">
                    <a
                      href="https://app.churnkey.co/register"
                      rel="nofollow"
                      class="inline-flex justify-center items-center px-4 py-4 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-brand-blue hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 w-full"
                    >
                      Get Started <font-awesome-icon :icon="['fas', 'arrow-right']" size="sm" class="ml-2" />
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
