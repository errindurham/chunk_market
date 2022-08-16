<template>
  <div>
    <!-- Hero -->
    <section
      class="relative pb-32 -mb-32 md:-mb-16 lg:pt-10 bg-no-repeat bg-cover bg-center lg:bg-stretch"
      :style="{ backgroundImage: 'url(' + require('~/assets/images/brand/bg-flow.png') + ')' }"
    >
      <div class="mx-auto max-w-screen-2xl w-full pt-16 pb-20 text-center lg:text-left lg:flex">
        <div class="px-4 lg:w-1/2 sm:px-8 xl:pr-12">
          <h3 class="text-brand-purple font-semibold text-xl">White Paper</h3>

          <h1 class="text-4xl md:text-5xl font-bold text-brand-black my-5 leading-tight">
            How to turn voluntary churn into a growth lever
          </h1>
          <p class="mt-4 pb-8 text-2xl leading-normal font-medium text-brand-brown max-w-screen-lg mx-auto">
            Since February 2021, we’ve analyzed over 500,000 cancellation sessions at Churnkey. What we learned
            about voluntary churn and cancellations might surprise you.
          </p>
          <div>
            <div class="align:center">
              <div class="flex-row gap-6 sm:w-2/3 lg:w-auto mx-auto mb-10 hidden sm:flex">
                <div class="flex-initial w-1/5">
                  <nuxt-img
                    loading="lazy"
                    placeholder
                    class="w-max"
                    src="/images/variants/white-papers/wp1-preview.svg"
                    alt="SaaS Churn Audit Cover"
                  />
                </div>
                <div class="flex-1 w-4/5 font-medium text-brand-brown text-left mt-1">
                  <p class="text-xl font-semibold text-brand-black">
                    In this white paper, you'll learn:
                  </p>
                  <div class="mt-4">
                    <font-awesome-icon :icon="['fas', 'check']" class="mr-2 text-brand-blue" />
                    How to retain 43% of cancelling customers
                  </div>
                  <div class="mt-2">
                    <font-awesome-icon :icon="['fas', 'check']" class="mr-2 text-brand-blue" />
                    What big tech companies know that you don't
                  </div>
                  <div class="mt-2">
                    <font-awesome-icon :icon="['fas', 'check']" class="mr-2 text-brand-blue" />
                    Why your business needs cancel flows
                  </div>
                  <div class="mt-2">
                    <font-awesome-icon :icon="['fas', 'check']" class="mr-2 text-brand-blue" />
                    Which techniques retain customers most
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="lg:w-1/2">
          <div class="relative px-6 sm:px-8 py-8 self-center m-auto bg-white rounded-lg shadow-md w-9/12">
            <div v-if="formSubmitted" class="text-center py-10">
              <div>
                <p class="text-4xl font-extrabold text-brand-black text-center leading-8">Insights en route!</p>
                <p class="text-lg text-gray-600 text-center mt-3 px-10 leading-6">
                  Check your email for a download link from Churnkey.
                </p>
              </div>
              <lottie :options="successAnimationOptions" :width="300" :height="300" />
            </div>
            <el-form
              v-else
              :model="signupForm"
              :rules="rules"
              ref="signupForm"
              class="email-capture"
              label-position="top"
              label-width="100px"
              @submit.prevent.native="onSubmit"
              id="growth-lever-white-paper-form"
              hide-required-asterisk
            >
              <el-form-item label="Full Name" class="font-bold text-left" prop="fullName">
                <el-input placeholder="Your Full Name" v-model="signupForm.fullName"></el-input>
              </el-form-item>
              <div class="grid grid-cols-2 gap-x-2" style="display: none">
                <el-form-item label="First Name" name="First name" class="font-bold text-left">
                  <el-input placeholder="Your First Name" :value="firstName"></el-input>
                </el-form-item>
                <el-form-item label="Last Name" name="Last name" class="font-bold text-left">
                  <el-input placeholder="Your Last Name" v-model="lastName"></el-input>
                </el-form-item>
              </div>
              <el-form-item label="Your Work Email" name="Email" class="font-bold text-left" prop="email">
                <el-input
                  placeholder="jill.doe@email.com"
                  class="placeholder:text-slate-400"
                  type="email"
                  v-model="signupForm.email"
                ></el-input>
              </el-form-item>
              <el-form-item label="Your Job Title" class="font-bold text-left" name="Job title" prop="jobTitle">
                <el-input placeholder="Vice President, Customer Success" v-model="signupForm.jobTitle"></el-input>
              </el-form-item>
              <el-form-item label="Company Name" name="Company name" class="font-bold text-left" prop="companyName">
                <el-input placeholder="Noveria Development, Inc." v-model="signupForm.companyName"></el-input>
              </el-form-item>
              <ck-button size="lg" class="max-w-full mt-4 mb-4" type="submit" v-loading="pending">
                <span class="px-4 xl:px-4 text-center text-md font-semibold">
                  Read Now
                  <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs"/></span>
                </span>
              </ck-button>
            </el-form>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonial -->
    <section>
      <Testimonial image="/images/people/impeccable-investor-headshot.jpg">
        Over the last 45 days, I've been able to lower churn by over 40% thanks to Churnkey's cancellation survey and
        win-back offers. As a super busy CEO, I love how simple Churnkey makes it to integrate, manage, and track. I'm
        just surprised my churn has dropped that fast.

        <template v-slot:author>
          Austin Bouley
        </template>
        <template v-slot:title>
          CEO of Impeccable Investor
        </template>
      </Testimonial>
    </section>

    <!-- Main content -->
    <section>
      <div class="container max-w-screen-xl mb-10 lg:px-36">
        <p class="md:text-4xl text-3xl font-semibold text-center leading-tight md:leading-snug">
          With Churnkey, you can unlock these superpowers for your business:
        </p>
      </div>
    </section>

    <div class="container text-center">
      <nuxt-img loading="lazy" placeholder class="inline mt-4 mb-8" src="/images/brand/squiggle.svg" />
    </div>

    <div class="container max-w-2xl mt-10 md:mt-16">
      <div class="md:grid md:grid-cols-2">
        <nuxt-link to="/feature/cancellation-insights" class="mb-8 flex justify-center md:justify-end group">
          <nuxt-img loading="lazy" placeholder src="/images/brand/nav-insights.svg" />

          <div class="w-56 ml-4">
            <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Customer Insights</h4>
            <p class="text-brand-brown group-hover:text-brand-blue">Answers for cancels</p>
          </div>
        </nuxt-link>

        <nuxt-link to="/feature/customer-segmentation" class="mb-8 flex justify-center md:justify-start group">
          <nuxt-img loading="lazy" placeholder src="/images/brand/nav-segments.svg" />

          <div class="w-56 ml-4">
            <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Segments</h4>
            <p class="text-brand-brown group-hover:text-brand-blue">Craft unique experiences</p>
          </div>
        </nuxt-link>

        <nuxt-link to="/feature/dynamic-offers" class="mb-8 flex justify-center md:justify-end group">
          <nuxt-img loading="lazy" placeholder src="/images/brand/nav-offers.svg" />

          <div class="w-56 ml-4">
            <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Dynamic Offers</h4>
            <p class="text-brand-brown group-hover:text-brand-blue">Deals to prevent churn</p>
          </div>
        </nuxt-link>

        <nuxt-link to="/feature/session-recordings" class="mb-8 flex justify-center md:justify-start group">
          <nuxt-img loading="lazy" placeholder src="/images/brand/nav-recordings.svg" />

          <div class="w-56 ml-4">
            <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Session Recordings</h4>
            <p class="text-brand-brown group-hover:text-brand-blue">Watch how customers react</p>
          </div>
        </nuxt-link>

        <nuxt-link to="/feature/no-code-editor" class="mb-8 flex justify-center md:justify-end group">
          <nuxt-img loading="lazy" placeholder src="/images/brand/nav-no-code.svg" />

          <div class="w-56 ml-4">
            <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">No-Code Editing</h4>
            <p class="text-brand-brown group-hover:text-brand-blue">Ship changes, fast</p>
          </div>
        </nuxt-link>

        <nuxt-link to="/feature/subscription-pauses" class="mb-8 flex justify-center md:justify-start group">
          <nuxt-img loading="lazy" placeholder src="/images/brand/nav-pauses.svg" />

          <div class="w-56 ml-4">
            <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Subscription Pauses</h4>
            <p class="text-brand-brown group-hover:text-brand-blue">Empower your customers</p>
          </div>
        </nuxt-link>
      </div>
    </div>

    <div class="container text-center">
      <nuxt-img loading="lazy" placeholder class="inline mt-12 mb-12" src="/images/brand/squiggle.svg" />
    </div>

    <section class="pb-16">
      <call-to-action></call-to-action>
    </section>
  </div>
</template>

<script>
import Lottie from 'vue-lottie/src/lottie.vue';
import CallToAction from '@/components/UI/CallToAction.vue';
import * as checkAnimation from '@/assets/animations/6687-check.json';
import Testimonial from '@/components/UI/Testimonial.vue';

const meta = {
  title: `How to turn voluntary churn into a growth lever`,
  description: `Since February 2021, we’ve analyzed more than 102,000 cancellation sessions at Churnkey. What we learned about voluntary churn and cancellations might surprise you.
`,
  image: 'https://churnkey.co/img/og-img-white-paper-1.jpg',
};

const rules = {
  fullName: [{ required: true, type: 'string', message: 'Full Name is required', trigger: 'blur' }],
  jobTitle: [{ required: true, type: 'string', message: 'Job Title is required', trigger: 'blur' }],
  companyName: [{ required: true, type: 'string', message: 'Company Name is required', trigger: 'blur' }],
  email: [{ required: true, type: 'email', message: 'Email is required', trigger: 'blur' }],
};

export default {
  name: 'WhitePaper',
  components: {
    CallToAction,
    Lottie,
    Testimonial,
  },
  data() {
    return {
      signupForm: {
        email: '',
        companyName: '',
        jobTitle: '',
        fullName: '',
      },
      rules,
      pending: false,
      error: '',
      formSubmitted: false,
      successAnimationOptions: {
        animationData: checkAnimation.default,
        loop: false,
      },
    };
  },
  computed: {
    firstName() {
      if (this.signupForm.fullName && this.signupForm.fullName.length) {
        return this.signupForm.fullName.split(' ')[0];
      }
      return '';
    },
    lastName() {
      if (this.signupForm.fullName && this.signupForm.fullName.length) {
        const split = this.signupForm.fullName.split(' ');
        split.shift();
        return split.join(' ');
      }
      return '';
    },
  },
  methods: {
    onSubmit() {
      this.pending = true;
      try {
        this.$refs.signupForm.validate(async (valid) => {
          if (valid) {
            await this.$axios.$post('https://api.churnkey.co/v1/api/m/form/growth-lever', {
              email: this.signupForm.email,
              companyName: this.signupForm.companyName,
              jobTitle: this.signupForm.jobTitle,
              fullName: this.signupForm.fullName,
            });
            this.formSubmitted = true;
          } else {
            console.log('not valid');
            this.pending = false;
          }
          return valid;
        });
      } catch (error) {
        console.log(error);
        this.error = error;
        this.pending = false;
      }
    },
  },
  head() {
    return {
      title: meta.title,
      meta: [
        {
          hid: 'description',
          name: 'description',
          content: meta.description,
        },
        // Open Graph
        { hid: 'og:image', property: 'og:image', content: meta.image },
        { hid: 'og:title', property: 'og:title', content: meta.title },
        { hid: 'og:type', property: 'og:type', content: 'website' },
        { hid: 'og:url', property: 'og:url', content: `https://churnkey.co/` },
        {
          hid: 'og:description',
          property: 'og:description',
          content: meta.description,
        },
        // Twitter Card
        { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
        { hid: 'twitter:title', name: 'twitter:title', content: meta.title },
        { hid: 'twitter:description', name: 'twitter:description', content: meta.description },
        { hid: 'twitter:image', name: 'twitter:image', content: meta.image },
      ],
    };
  },
};
</script>
