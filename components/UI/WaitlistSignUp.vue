<template>
  <mailchimp-subscribe
    url="https://churnkey.us2.list-manage.com/subscribe/post-json"
    user-id="72f30db8c898c5ea3cd08c25c"
    list-id="9a78614b2b"
  >
    <template v-slot="{ subscribe, setEmail, error, success, loading }">
      <form
        @submit.prevent="subscribe"
        class="el-input el-input-group el-input-group--append mailing-list-form is-size-6"
        style="max-width: 600px;"
      >
        <input
          type="text"
          autocomplete="off"
          placeholder="Type your email..."
          class="el-input__inner is-mobile"
          @input="setEmail($event.target.value)"
        />
        <button
          type="submit"
          class="el-button has-background-info has-text-white has-text-weight-bold el-button--default mobile-button is-hidden-tablet is-hidden-desktop"
          tabindex="-1"
        >
          <span v-if="!success && !error && !loading">Get on the Wait List →</span>
          <span v-if="success">Great. You're on the list!</span>
          <span v-if="error">Oops! Something went wrong.</span>
          <span v-if="loading">Loading...</span>
        </button>
        <div class="el-input-group__append is-hidden-mobile">
          <button
            type="submit"
            class="el-button has-background-info has-text-white has-text-weight-bold has-no-border-radius el-button--default"
            tabindex="-1"
          >
            <span v-if="!success && !error && !loading">Get on the Wait List →</span>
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

<style scoped>
.mobile-button {
  margin-top: 1.2em;
  min-width: 300px;
  width: 100%;
  border-radius: 8px !important;
}

@media screen and (max-width: 768px) {
  .el-input__inner {
    border-radius: 8px !important;
  }
}
</style>
