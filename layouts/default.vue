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
import { trackEvent } from '@/plugins/mixpanel';

export default {
  components: {
    TheNavbar,
    TheFooter,
  },
  mounted() {
    window.addEventListener('savvycal.scheduled', (ev, ...rest) => {
      // The `detail` property contains the following data about the newly-scheduled event:
      //   id, startAt, endAt, email, displayName, fields, phoneNumber, timeZone, guests
      const data = ev.detail;
      // distinguish between demo and chat with us
      let isChat = false;
      const stripeField = data.fields?.find((field) => field.id === '5kzv7BoM');
      if (stripeField) {
        isChat = true;
      }
      if (isChat) {
        this.$gtm.push({
          event: 'conversion',
          send_tnbao: 'AW-585027473/Ak9vCLiV2tIDEJGf-5YC',
        });
      } else {

        trackEvent('DEMO:BOOKED_DEMO', { $email: data.email, $name: data.displayName });

        this.$gtm.push({
          event: 'conversion',
          send_to: 'AW-585027473/Ak9vCLiV2tIDEJGf-5YC',
        });
      }
    });
  },
};
</script>

<style>
.nuxt-container {
  min-height: calc(100vh - 102px - 50px);
}
</style>
