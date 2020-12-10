<template>
  <footer class="bg-white">
    <div class="max-w-screen-xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8">
      <div class="lg:grid lg:grid-cols-4 lg:gap-8">
        <div class="lg:col-span-1 flex justify-center lg:block">
          <div class="space-y-8">
            <nuxt-link to="/">
              <div class="flex items-center">
                <img :src="require(`~/assets/images/brand/icon.svg`)" class="h-12 w-auto inline-block" alt="Logo" />
                <span class="text-brand-black font-extrabold text-3xl ml-2 tracking-tight">ChurnKey</span>
              </div>
            </nuxt-link>
            <div class="flex space-x-6 text-xl">
              <a href="mailto:hey@churnkey.co" class="text-brand-blue hover:text-opacity-75">
                <span class="sr-only">Email</span>
                <font-awesome-icon :icon="['fas', 'envelope']" />
              </a>
              <a href="https://twitter.com/getchurnkey" target="_blank" class="text-brand-blue hover:text-opacity-75">
                <span class="sr-only">Twitter</span>
                <font-awesome-icon :icon="['fab', 'twitter']" />
              </a>
              <a
                href="https://www.linkedin.com/company/churnkey/"
                target="_blank"
                class="text-brand-blue hover:text-opacity-75"
              >
                <span class="sr-only">LinkedIn</span>
                <font-awesome-icon :icon="['fab', 'linkedin-in']" />
              </a>
              <a href="https://angel.co/company/churnkey" target="_blank" class="text-brand-blue hover:text-opacity-75">
                <span class="sr-only">Angel List</span>
                <font-awesome-icon :icon="['fab', 'angellist']" />
              </a>
              <a href="https://facebook.com/churnkey/" target="_blank" class="text-brand-blue hover:text-opacity-75">
                <span class="sr-only">Facebook</span>
                <font-awesome-icon :icon="['fab', 'facebook']" />
              </a>
            </div>
          </div>
        </div>
        <div class="mt-12 lg:grid grid-cols-2 gap-8 lg:mt-0 lg:col-span-2 flex justify-center space-x-12 lg:space-x-0">
          <div class="ml-4">
            <h4 class="text-lg leading-5 font-bold text-brand-black">
              Product
            </h4>

            <ul class="mt-4 space-y-4">
              <li>
                <a href="/" class="text-base leading-6 text-gray-700 hover:text-gray-900">
                  Learn More
                </a>
              </li>
              <li>
                <a href="/pricing" class="text-base leading-6 text-gray-700 hover:text-gray-900">
                  Pricing
                </a>
              </li>
              <li>
                <a href="/sales-pitch" class="text-base leading-6 text-gray-700 hover:text-gray-900">
                  Sales Pitch
                </a>
              </li>
              <li v-if="false">
                <a href="#" class="text-base leading-6 text-gray-700 hover:text-gray-900">
                  Guides
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 class="text-lg leading-5 font-bold text-brand-black">
              Company
            </h4>
            <ul class="mt-4 space-y-4">
              <li v-if="false">
                <a href="#" class="text-base leading-6 text-gray-700 hover:text-gray-900">
                  About Us
                </a>
              </li>
              <li>
                <a href="/blog" class="text-base leading-6 text-gray-700 hover:text-gray-900">
                  Blog
                </a>
              </li>
              <li>
                <a
                  href="https://app.churnkey.co/terms"
                  target="_blank"
                  class="text-base leading-6 text-gray-700 hover:text-gray-900"
                >
                  Terms
                </a>
              </li>
              <li>
                <a
                  href="https://app.churnkey.co/privacy-policy"
                  target="_blank"
                  class="text-base leading-6 text-gray-700 hover:text-gray-900"
                >
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div class="mt-12 lg:mt-0 flex justify-center lg:block">
          <div class="space-y-6">
            <a class="typeform-share link" href="https://form.typeform.com/to/SCXKGPmP?typeform-medium=embed-snippet" data-mode="popup" data-size="100" data-hide-headers="true" target="_blank">
              <button class="w-full sm:w-64 py-4 px-6 text-white bg-brand-blue hover:bg-opacity-75 text-lg font-semibold rounded-lg">
                  Book a Demo →
              </button>
            </a> 
            <script> 
              (function() { var qs,js,q,s,d=document, gi=d.getElementById, ce=d.createElement, gt=d.getElementsByTagName, id="typef_orm_share", b="https://embed.typeform.com/"; if(!gi.call(d,id)){ js=ce.call(d,"script"); js.id=id; js.src=b+"embed.js"; q=gt.call(d,"script")[0]; q.parentNode.insertBefore(js,q) } })() 
            </script>
            <div v-if="false">
              <a href="https://app.churnkey.co">
                <button
                  class="w-full sm:w-64 py-4 px-6 text-brand-blue border-gray-200 bg-white hover:bg-gray-100 border-4 text-lg font-semibold rounded-lg"
                >
                  Sign In
                </button>
              </a>
            </div>
          </div>
        </div>
      </div>
      <div class="mt-12 border-t border-gray-200 pt-8">
        <p class="text-base leading-6 text-gray-400 text-center">
          &copy; 2020 Churnkey, LLC. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'TheFooter',
};
</script>
