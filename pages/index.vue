<template>
  <div>
    <section class="section">
      <div class="container narrow-container has-text-centered">
        <h1 class="is-size-1 has-text-weight-bold has-small-margin-top has-line-height-115">
          We face your business' churn so you don't have to.
        </h1>
        <p class="has-large-margin-top is-size-5-6">
          ChurnKey helps you retain more customers with customized offboarding experiences. Implement in clicks, not dev
          hours
        </p>
        <div class="has-large-margin-vertical">
          <el-input
            v-model="email"
            placeholder="Type your email address"
            style="max-width: 400px;"
            @keydown.enter.prevent.native="triggerSignUp"
          >
            <template slot="append">
              <el-button tabindex="-1" @click="triggerSignUp">Get on the Waitlist</el-button>
            </template>
          </el-input>
        </div>
      </div>
    </section>
    <section class="section has-small-padding-top">
      <div class="container narrow-container"></div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'Home',
};
</script>
