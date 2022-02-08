<template>
  <div class="font-medium">
    <the-navbar />
    <nuxt class="nuxt-container" />
    <the-footer />
  </div>
</template>

<script>
import TheNavbar from '@/components/TheNavbar.vue';
import TheFooter from '@/components/TheFooter.vue';

export default {
  components: {
    TheNavbar,
    TheFooter,
  },
};
</script>

<style>
.nuxt-container {
  min-height: calc(100vh - 102px - 50px);
}
</style>
