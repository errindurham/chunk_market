<template>
  <div>
    <section class="section has-background-sand">
      <div class="container narrowish-container has-text-centered">
        <h1
          class="is-size-0 is-size-2-mobile has-letter-spacing-1 has-text-weight-bold has-text-black has-small-margin-top has-small-margin-bottom has-line-height-135"
        >
          We face your business' churn so you don't have to.
        </h1>
        <p
          class="has-letter-spacing-1 has-small-margin-top has-large-padding-bottom is-size-3 is-size-5-mobile has-line-height-145 has-text-weight-semibold has-text-brown"
        >
          ChurnKey helps you
          <span class="has-text-success">retain more customers</span> with customized offboarding experiences. Implement
          in clicks, <span class="has-text-danger">not dev hours</span>.
        </p>
        <div class="has-large-margin-vertical">
          <mailchimp-subscribe
            url="https://churnkey.us2.list-manage.com/subscribe/post-json"
            user-id="72f30db8c898c5ea3cd08c25c"
            list-id="9a78614b2b"
            @error="onError"
            @success="onSuccess"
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
                  class="el-input__inner"
                  @input="setEmail($event.target.value)"
                />
                <div class="el-input-group__append">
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

          <!-- <el-input
            v-model="email"
            placeholder="Type your email address"
            style="max-width: 600px;"
            @keydown.enter.prevent.native="triggerSignUp"
          >
            <template slot="append">
              <el-button
                tabindex="-1"
                @click="triggerSignUp"
                class="has-background-info has-text-white has-text-bold has-no-border-radius"
                >Get on the Wait List →</el-button
              >
            </template>
          </el-input> -->
        </div>
      </div>
    </section>
    <section class="section has-large-padding-top has-background-sand">
      <div class="container narrowish-container has-large-padding-bottom">
        <div class="columns is-mobile is-multiline">
          <div
            class="column is-12-mobile is-4-tablet is-12-mobile is-4-tablet has-text-black is-size-5 is-size-6-mobile"
          >
            <icon-card :icon="['fab', 'stripe']" color="#FF715B">Connect your Stripe account.</icon-card>
          </div>
          <div
            class="column is-12-mobile is-4-tablet is-12-mobile is-4-tablet has-text-black is-size-5 is-size-6-mobile"
          >
            <icon-card :icon="['fas', 'shapes']" color="#F7B200">Build your custom offboarding flow.</icon-card>
          </div>
          <div
            class="column is-12-mobile is-4-tablet is-12-mobile is-4-tablet has-text-black is-size-5 is-size-6-mobile"
          >
            <icon-card :icon="['fas', 'code']" color="#28A671">Copy and paste a small amount of code.</icon-card>
          </div>
        </div>
        <div class="has-large-padding-top has-padding-bottom has-letter-spacing-1">
          <p class="is-size-2 is-size-4-mobile has-line-height-135 has-text-weight-semibold has-text-brown">
            <span class="has-text-black">Churn is the compound interest of any SaaS business.</span>
            If you can't reduce cancellations, you're permanently capping your growth.
            <span>So, you're trying it all:</span>
            crafting custom cancellation flows, installing live chat widgets, hiring service reps, crafting win-back
            email campaigns.
            <span class="has-text-black">It's a lot of work. And a lot of it isn't working.</span>
          </p>
        </div>
      </div>
    </section>
    <section class="section has-letter-spacing-1">
      <div class="container narrowish-container has-large-padding-top">
        <div class="has-text-centered">
          <p class="is-size-3 has-text-info has-text-weight-semibold has-margin-bottom">Preventing just</p>
          <font-awesome-layers full-width class="fa-10x fa-fw">
            <font-awesome-icon :icon="['fas', 'circle']" class="has-text-info" />
            <font-awesome-layers-text
              :style="{ color: 'white', fontWeight: 'bold' }"
              transform="shrink-10"
              value="1%"
            ></font-awesome-layers-text>
          </font-awesome-layers>
          <p
            class="is-size-4 has-text-info has-text-weight-semibold has-margin-vertical has-margins-centered"
            style="max-width: 600px"
          >
            more of your customers from cancelling means your revenue would be up XX% over twelve months.
          </p>
          <img
            :src="require(`~/assets/images/samples/green-down-arrow.png`)"
            style="height: 92px; width: 64px; margin: 30px auto 0; text-align: center;"
          />
        </div>
      </div>
    </section>
    <section class="section">
      <div class="container">
        <div class="narrowish-container has-margins-centered">
          <p
            class="is-size-2 is-size-4-mobile has-line-height-135 has-text-weight-semibold has-letter-spacing-1 has-text-brown"
          >
            <span class="has-text-black">How much bigger could your business be?</span>
            On average, ChurnKey retains 30% more of your customers.
          </p>
        </div>
        <div class="has-large-margin-top has-padding-top">
          <revenue-projection />
        </div>
      </div>
    </section>
    <section class="section has-small-padding-top">
      <div class="container narrowish-container">
        <logo-divider class="has-padding-bottom" />
        <p
          class="is-size-2 is-size-4-mobile has-line-height-135 has-letter-spacing-1 has-text-brown has-text-weight-semibold"
        >
          <span class="has-text-black">How does ChurnKey work for you?</span>
          We handle the heavy lifting when it comes to your offboarding experiences. Implement in just a few clicks so
          your product, engineering, and marketing teams can get back to doing what they do best.
        </p>
      </div>
    </section>
    <section class="section">
      <div class="container narrowish-container">
        <img
          :src="require(`~/assets/images/samples/illustration-group.png`)"
          style="height: auto;width: 100%;margin-top:1em;"
        />
      </div>
    </section>
    <section class="section has-text-weight-semibold has-letter-spacing-1">
      <div class="container narrowish-container">
        <p class="has-text-danger is-size-2 is-size-3-mobile has-line-height-135">Session Recordings</p>
        <p class="is-size-2 is-size-3-mobile has-line-height-135">
          Watch which offers work, and which ones need work.
        </p>
        <p class="is-size-3 is-size-4-mobile has-margin-top has-text-brown">
          See how every customer reacts,
          <span class="has-text-black">in real-time session recordings</span>, to the offers you present to them. Watch
          what gives them pause and what makes them pause, so you can tune your offboarding experiences.
        </p>
      </div>
    </section>
    <section class="section has-small-padding-top has-text-weight-semibold has-letter-spacing-1">
      <div class="container narrowish-container">
        <logo-divider class="has-large-padding-bottom" />
        <p class="has-text-danger has-text-weight-semibold is-size-2 is-size-3-mobile has-line-height-135">
          Deals that Convert
        </p>
        <p class="is-size-2 is-size-3-mobile has-line-height-135">
          Offer incentives for customers to stay. Pauses, coupons, chat, phone support.
        </p>
        <img
          :src="require(`~/assets/images/samples/action-summary.png`)"
          style="height: auto;width: 100%;margin-top:1em;"
        />
        <p class="is-size-3 is-size-4-mobile has-margin-top has-text-brown">
          Right customer, right message, right time.
          <span class="has-text-black">Dynamically trigger</span>
          deals and interventions based on variables like lifetime value, subscription tier, loyalty, and more.
        </p>
      </div>
    </section>
    <section class="section has-small-padding-top has-text-weight-semibold has-letter-spacing-1">
      <div class="container narrowish-container">
        <logo-divider class="has-large-padding-bottom" />
        <p class="has-text-danger is-size-2 is-size-3-mobile has-line-height-135">Living Insights</p>
        <p class="is-size-2 is-size-3-mobile has-line-height-135">
          See why customers leave, which deals they take, and who's most at risk.
        </p>
        <img
          :src="require(`~/assets/images/samples/cancel-flow-diagram.png`)"
          style="height: auto;width: 100%;margin-top:1em;"
        />
        <p class="is-size-3 is-size-4-mobile has-margin-top has-text-brown">
          See how healthy your customer base is at a glance. Understand the top reasons
          <span class="has-text-black">why they leave</span>
          your product and
          <span class="has-text-black">what made them stay</span>. Keep an eye on accounts that seem to be thinking
          about leaving.
        </p>
      </div>
    </section>
    <!-- 
    <section class="section has-small-padding-top has-text-weight-semibold has-letter-spacing-1">
      <div class="container narrowish-container">
        <logo-divider class="has-large-padding-bottom" />
        <p class="has-text-danger has-text-weight-semibold is-size-2 is-size-3-mobile has-line-height-135">Follow-Up Messaging</p>
        <p class="is-size-2 is-size-3-mobile has-line-height-135">
          Send emails to customers who cancel to learn even more about churn.
        </p>
        <p class="is-size-3 is-size-4-mobile has-margin-top has-text-brown">
          See how every customer reacts,
          <span class="has-text-black">in real-time session recordings</span>, to the offers you present to them.
          Watch what gives them cause, what makes them pause, so you can tune your offboarding experiences.
        </p>
      </div>
    </section>
    -->
    <section class="section has-small-padding-top has-text-weight-semibold has-letter-spacing-1">
      <div class="container narrowish-container">
        <logo-divider class="has-large-padding-bottom" />
        <p class="has-text-danger is-size-2 is-size-3-mobile has-line-height-135">No Code Required</p>
        <p class="is-size-2 is-size-3-mobile has-line-height-135">
          Deploy changes, tweak branding, rewrite copy, create new offers. All on your own.
        </p>
        <img
          :src="require(`~/assets/images/samples/flow-creation.png`)"
          style="height: auto;width: 100%;margin-top:1em;"
        />
        <p class="is-size-3 is-size-4-mobile has-margin-top has-text-brown">
          Connect your Stripe account, copy and paste ChurnKey's code snippet, and that's it. No more engineering help
          required.
          <span class="has-text-black">Build and modify your offboarding experience</span>
          whenever you need to.
        </p>
      </div>
    </section>
    <section class="section">
      <div class="container narrowish-container">
        <div
          class="has-background-sand has-text-weight-semibold has-border-radius-8 has-large-padding-horizontal has-large-padding-vertical"
        >
          <p class="is-size-3 is-size-4-mobile has-margin-top has-text-brown has-letter-spacing-1 has-line-height-135">
            <span class="has-text-black">Build a bigger SaaS business with ChurnKey.</span>
            Get on the wait list for early access. Launching with Stripe support soon.
          </p>
          <div class="has-large-margin-vertical">
            <mailchimp-subscribe
              url="https://churnkey.us2.list-manage.com/subscribe/post-json"
              user-id="72f30db8c898c5ea3cd08c25c"
              list-id="9a78614b2b"
              @error="onError"
              @success="onSuccess"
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
                    class="el-input__inner"
                    @input="setEmail($event.target.value)"
                  />
                  <div class="el-input-group__append">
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
            <!-- <el-input
              v-model="email"
              placeholder="Type your email..."
              style="max-width: 400px;"
              @keydown.enter.prevent.native="triggerSignUp"
            >
              <template slot="append">
                <el-button
                  tabindex="-1"
                  @click="triggerSignUp"
                  class="has-background-info has-text-white has-no-border-radius"
                  >Get on the Waitlist</el-button
                >
              </template>
            </el-input> -->
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import MailchimpSubscribe from 'vue-mailchimp-subscribe';

import IconCard from '@/components/UI/IconCard.vue';
import LogoDivider from '@/components/UI/LogoDivider.vue';
import RevenueProjection from '@/components/UI/RevenueProjection.vue';

const meta = {
  title: `ChurnKey | Unlock your company’s revenue potential.`,
  description:
    'Churnkey handles the heavy lifting for your SaaS&quot;s offboarding experience. One line of code cuts churn in minutes thanks to dynamic deals, session recording, insights and more. Book a demo or try it free.',
  image: 'https://storage.floom.app/file/735ddb0c-905b-4883-8904-25f343fc6f8a/imageSrc.png',
};

export default {
  name: 'Home',
  components: {
    IconCard,
    LogoDivider,
    RevenueProjection,
    MailchimpSubscribe,
  },
  data() {
    return {
      email: '',
    };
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

        {
          hid: 'og:description',
          property: 'og:description',
          content: meta.description,
        },
        // Twitter Card
        { hid: 'twitter:title', name: 'twitter:title', content: meta.title },
        { hid: 'twitter:description', name: 'twitter:description', content: meta.description },
        { hid: 'twitter:image', name: 'twitter:image', content: meta.image },
      ],
    };
  },
};
</script>
