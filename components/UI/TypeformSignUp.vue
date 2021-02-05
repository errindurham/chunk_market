<template>
  <div>
    <form class="el-input el-input-group el-input-group--append mailing-list-form text-xl" style="max-width: 600px;">
      <input type="text" autocomplete="off" placeholder="Type your email..." class="el-input__inner" v-model="email" />
      <!-- mobile display  -->
      <!-- <typeform-link>
        <button
          type="submit"
          class="submit-button el-button el-button--default mobile-button hide-non-mobile"
          tabindex="-1"
        >
          Get Access →
        </button>
      </typeform-link> -->
      <a
        href="https://app.churnkey.co/register"
        rel="nofollow"
        target="_blank"
        class="submit-button el-button el-button--default mobile-button hide-non-mobile"
      >
        Get Started →
      </a>
      <!-- desktop display  -->
      <div class="el-input-group__append hide-mobile">
        <!-- <typeform-link>
          <button class="submit-button el-button rounded-none el-button--default">
            Get Access →
          </button>
        </typeform-link> -->
        <div class="rounded-md">
          <a
            href="https://app.churnkey.co/register"
            rel="nofollow"
            target="_blank"
            class="submit-button el-button rounded-none el-button--default"
          >
            Get Started →
          </a>
        </div>
      </div>
    </form>
  </div>
</template>

<script>
export default {
  name: 'TypeformSignUp',
  data() {
    return {
      email: '',
    };
  },
  methods: {},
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
}

.mobile-button {
  margin-top: 1.2em;
  min-width: 300px;
  width: 100%;
  border-radius: 8px !important;
}

.submit-button {
  @apply text-white #{!important};
  @apply bg-brand-blue #{!important};
  @apply font-bold;
}

@media screen and (max-width: 768px) {
  .el-input__inner {
    border-radius: 8px !important;
  }
}
</style>
