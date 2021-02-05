<template>
  <nav role="navigation" aria-label="main navigation">
    <div class="relative bg-white">
      <div class="max-w-6xl mx-auto px-4 sm:px-6">
        <div class="flex justify-between items-center border-b-2 border-gray-100 py-6 md:justify-start md:space-x-10">
          <div class="lg:w-0 lg:flex-1">
            <nuxt-link to="/" class="flex">
              <img :src="require(`~/assets/images/brand/IconSquare.png`)" class="h-8 w-auto" alt="ChurnKey" />
              <span class="font-bold text-2xl text-brand-black tracking-tight ml-2">ChurnKey</span>
            </nuxt-link>
          </div>
          <div class="-mr-2 -my-2 md:hidden">
            <button
              v-show="!showMenu"
              @click="showMenu = true"
              type="button"
              class="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 focus:text-gray-500 transition duration-150 ease-in-out"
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
            <nuxt-link
              to="/pricing"
              class="items-center text-lg font-medium text-gray-700 hover:text-gray-900 focus:outline-none focus:text-gray-900 transition ease-in-out duration-150"
            >
              Pricing
            </nuxt-link>
            <nuxt-link
              to="/blog"
              class="items-center text-lg font-medium text-gray-700 hover:text-gray-900 focus:outline-none focus:text-gray-900 transition ease-in-out duration-150"
            >
              Blog
            </nuxt-link>
            <a
              v-if="true"
              href="https://app.churnkey.co"
              rel="nofollow"
              target="_blank"
              class="items-center text-lg font-medium text-gray-700 hover:text-gray-900 focus:outline-none focus:text-gray-900 transition ease-in-out duration-150"
            >
              Sign In →
            </a>

            <div class="rounded-md">
              <a
                href="https://app.churnkey.co/register"
                rel="nofollow"
                target="_blank"
                class="px-5 py-3 border border-transparent text-base font-medium rounded-md text-white bg-brand-blue hover:opacity-90 w-full"
              >
                Get Started →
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
        <div v-show="showMenu" class="absolute top-0 inset-x-0 p-2 transition transform origin-top-right md:hidden">
          <div class="rounded-lg shadow-lg">
            <div class="rounded-lg ring-1 ring-black ring-opacity-5 bg-white divide-y-2 divide-gray-50">
              <div class="pt-5 pb-6 px-5 space-y-6">
                <div class="flex items-center justify-between">
                  <div>
                    <nuxt-link to="/" class="flex">
                      <img :src="require(`~/assets/images/brand/IconSquare.png`)" class="h-8 w-auto" alt="ChurnKey" />
                      <span class="font-bold text-2xl text-brand-black tracking-tight ml-2">ChurnKey</span>
                    </nuxt-link>
                  </div>
                  <div class="-mr-2">
                    <button
                      type="button"
                      v-show="showMenu"
                      @click="showMenu = false"
                      class="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 focus:text-gray-500 transition duration-150 ease-in-out"
                    >
                      <!-- Heroicon name: x -->
                      <svg
                        class="h-6 w-6"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
                <div>
                  <nav class="grid gap-y-8">
                    <nuxt-link
                      to="/blog"
                      class="-m-3 p-3 flex items-center space-x-3 rounded-md hover:bg-gray-50 transition ease-in-out duration-150"
                    >
                      <div class="text-base leading-6 font-medium text-gray-900">
                        Blog
                      </div>
                    </nuxt-link>
                    <nuxt-link
                      to="/pricing"
                      class="-m-3 p-3 flex items-center space-x-3 rounded-md hover:bg-gray-50 transition ease-in-out duration-150"
                    >
                      <div class="text-base leading-6 font-medium text-gray-900">
                        Pricing
                      </div>
                    </nuxt-link>
                  </nav>
                </div>
              </div>
              <div class="py-6 px-5 space-y-6">
                <div class="space-y-6">
                  <typeform-link>
                    <button
                      type="button"
                      class="inline-flex items-center px-4 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-brand-blue hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                      Get Access →
                    </button>
                    <br />
                    <br />
                  </typeform-link>
                  <a
                    v-if="true"
                    href="https://app.churnkey.co"
                    rel="nofollow"
                    class="items-center text-lg font-medium text-gray-700 hover:text-gray-900 focus:outline-none focus:text-gray-900 transition ease-in-out duration-150"
                  >
                    Sign In →
                  </a>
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
import TypeformLink from '@/components/UI/TypeformLink.vue';

export default {
  name: 'TheNavbar',
  components: {
    TypeformLink,
  },
  data() {
    return {
      showMenu: false,
    };
  },
  watch: {
    $route() {
      this.showMenu = false;
    },
  },
};
</script>

components: { TypeformLink },
