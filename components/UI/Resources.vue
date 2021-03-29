<template>
  <div class="md:grid grid-cols-1 text-left ">
    <div class="mb-8 flex justify-center md:justify-start group">
      <nuxt-link to="/churn-audit" class="flex items-center">
        <img :src="require(`~/assets/images/brand/nav-insights.svg`)" />
        <span class="ml-4 text-md font-semibold text-gray-700 group-hover:text-brand-blue">Churn Audit</span>
      </nuxt-link>
    </div>
    <div class = "mb-8 flex justify-center md:justify-start  group">
      <a href="https://churnkey.gitbook.io/churnkey/" class="flex items-center ">
             <img :src="require(`~/assets/images/brand/nav-no-code.svg`)" />   <span class="ml-4 text-md font-semibold text-gray-700 group-hover:text-brand-blue">Docs</span>
      </a>
    </div>
    <div class="mb-8 flex justify-center md:justify-start group">
      <nuxt-link to="/saas-churn-calculator" class="flex items-center">
        <img :src="require(`~/assets/images/brand/nav-offers.svg`)" />
        <span class="ml-4 text-md font-semibold text-gray-700 group-hover:text-brand-blue">Churn Calculator</span>
      </nuxt-link>
    </div>
    
  </div>
</template>

<script>
export default {
  name: 'Resources',
};
</script>
