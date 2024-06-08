<template>
  <mailchimp-subscribe
    url="https://churnkey.us2.list-manage.com/subscribe/post-json"
    user-id="72f30db8c898c5ea3cd08c25c"
    list-id="9a78614b2b"
  >
    <template v-slot="{ subscribe, setEmail, error, success, loading }">
      <form
        @submit.prevent="subscribe"
        class="el-input el-input-group el-input-group--append mailing-list-form text-xl"
        style="max-width: 600px;"
      >
        <input
          type="text"
          autocomplete="off"
          placeholder="Type your email..."
          class="el-input__inner"
          @input="setEmail($event.target.value)"
        />
        <!-- mobile display  -->
        <button
          type="submit"
          class="submit-button el-button el-button--default mobile-button hide-non-mobile"
          tabindex="-1"
        >
          <span v-if="!success && !error && !loading">Get Email Updates →</span>
          <span v-if="success">Great. You're on the list!</span>
          <span v-if="error">Oops! Something went wrong.</span>
          <span v-if="loading">Loading...</span>
        </button>
        <!-- desktop display  -->
        <div class="el-input-group__append hide-mobile">
          <button type="submit" class="submit-button el-button rounded-none el-button--default" tabindex="-1">
            <span v-if="!success && !error && !loading">Get Email Updates →</span>
            <span v-if="success">Great. You're on the list!</span>
            <span v-if="error">Oops! Something went wrong.</span>
            <span v-if="loading">Loading...</span>
          </button>
        </div>
      </form>
    </template>
  </mailchimp-subscribe>
</template>

<script>
import MailchimpSubscribe from 'vue-mailchimp-subscribe';

export default {
  name: 'WaitlistSignUp',
  components: {
    MailchimpSubscribe,
  },
};
</script>

<style lang="scss" scoped>
@media (max-width: 639px) {
  .hide-mobile {
    display: none;
  }
}

@media (min-width: 640px) {
  .hide-non-mobile {
    display: none;
  }

  .mailing-list-form input[type='text'] {
    border-right: none;
  }
}

.mobile-button {
  margin-top: 0.5em;
  min-width: 300px;
  width: 100%;
  border-radius: 8px !important;
}

.submit-button {
  @apply text-white #{!important};
  @apply bg-brand-blue #{!important};
  @apply font-semibold;
}

@media screen and (max-width: 768px) {
  .el-input__inner {
    border-radius: 8px !important;
  }
}
</style>
