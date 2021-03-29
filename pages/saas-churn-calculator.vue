<template>
  <div>
    
    
    <section class="py-16">
      <div class="container">
        <div class="mt-8 pt-6">
          <revenue-projection />
        </div>
      </div>
    </section>

    <section class="pt-2">
      <div class="container max-w-screen-lg mx-auto">
        <logo-divider class="pb-4" />
        <p class="text-3xl md:text-4xl leading-snug tracking-tight text-brand-brown font-semibold pt-4">
          <span class="text-brand-black">How does Churnkey work for you?</span>
          We handle the heavy lifting when it comes to your offboarding experiences. Implement in just a few clicks so
          your product, engineering, and marketing teams can get back to doing what they do best.
        </p>
      </div>
    </section>

    <section class="pt-16 pb-4 tracking-tight">
      <div class="container max-w-screen-lg">
        <img
          class="hidden md:block"
          :src="require(`~/assets/images/samples/illustration-group.png`)"
          style="height: auto;width: 100%;margin-top:1em;"
        />
        <div class="block md:hidden">
          <div class="grid grid-cols-1 gap-4 columns pt-6 bg-brand-sand">
            <div class="mx-1 text-brand-black">
              <img :src="require(`~/assets/images/samples/mobile/cancel-sm.png`)" />
              <p class="text-2xl mx-4 mb-5 text-brand-brown font-semibold">
                When a customer tries to cancel their subscription, your customized Churnkey flow intercepts them.
              </p>
            </div>
            <div class="text-brand-black">
              <img :src="require(`~/assets/images/samples/mobile/personalized-sm.png`)" />
              <p class="text-2xl mx-4 mb-5 text-brand-brown font-semibold">
                Personalized offers are dynamically presented based on your rules, Stripe data, and support team.
              </p>
            </div>
            <div class="text-brand-black">
              <img :src="require(`~/assets/images/samples/mobile/tracking-sm.png`)" />
              <p class="text-2xl mx-4 mb-5 text-brand-brown font-semibold">
                Track your reduced churn, the customers you've won back, which offers perform best, and why customers
                leave. See who's thinking of leaving and which cohorts are most at-risk.
              </p>
            </div>
            <div class="pb-5 text-brand-black">
              <img :src="require(`~/assets/images/samples/mobile/recordings-sm.png`)" />
              <p class="text-2xl mx-4 mb-5 text-brand-brown font-semibold">
                Play back every offboarding session in real-time to see how customers respond.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section class="pt-16 pb-4 font-semibold tracking-tight">
      <div class="container max-w-screen-lg mx-auto">
        <p class="text-brand-red text-4xl md:text-4xl leading-snug">Session Recordings</p>
        <p class="text-3xl md:text-3xl leading-snug mt-2">Watch which offers work, and which ones need work.</p>
        <video controls autoplay class="mt-4">
          <source src="~/assets/demo-session.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <p class="text-2xl md:text-3xl mt-4 text-brand-brown">
          See how every customer reacts,
          <span class="text-brand-black">in real-time session recordings</span>, to the offers you present to them.
          Watch what gives them pause and what makes them pause, so you can tune your offboarding experiences.
        </p>
      </div>
    </section>
    <section class="pt-2 font-semibold tracking-tight">
      <div class="container max-w-screen-lg mx-auto">
        <logo-divider class="pb-8" />
        <p class="text-brand-red font-semibold text-3xl md:text-4xl leading-snug">
          Deals that Convert
        </p>
        <p class="text-3xl md:text-3xl leading-snug mt-2">
          Offer incentives for customers to stay. Pauses, coupons, chat, phone support.
        </p>
        <img
          :src="require(`~/assets/images/samples/action-summary.png`)"
          style="height: auto;width: 100%;margin-top:1em;"
        />
        <p class="text-2xl md:text-3xl mt-4 text-brand-brown">
          Right customer, right message, right time.
          <span class="text-brand-black">Dynamically trigger</span>
          deals and interventions based on variables like lifetime value, subscription tier, loyalty, and more.
        </p>
      </div>
    </section>
    <section class="pt-2 font-semibold tracking-tight">
      <div class="container max-w-screen-lg mx-auto">
        <logo-divider class="pb-8" />
        <p class="text-brand-black text-4xl md:text-4xl leading-snug">All The Things You Can Do With Churnkey</p>
        <Features />
      </div>
    </section>
    <!-- 
    <section class="pt-2 font-semibold tracking-tight">
      <div class="container max-w-screen-lg mx-auto">
        <logo-divider class="pb-8" />
        <p class="text-brand-red font-semibold text-3xl md:text-4xl leading-snug">Follow-Up Messaging</p>
        <p class="text-3xl md:text-3xl leading-snug mt-2">
          Send emails to customers who cancel to learn even more about churn.
        </p>
        <p class="text-2xl md:text-3xl mt-4 text-brand-brown">
          See how every customer reacts,
          <span class="text-brand-black">in real-time session recordings</span>, to the offers you present to them.
          Watch what gives them cause, what makes them pause, so you can tune your offboarding experiences.
        </p>
      </div>
    </section>
    -->
    <section class="pt-2 font-semibold tracking-tight">
      <div class="container max-w-screen-lg mx-auto">
        <logo-divider class="pb-8" />
        <p class="text-brand-red text-4xl md:text-4xl leading-snug">Conversion Conversations</p>
        <p class="text-3xl md:text-3xl leading-snug mt-2">
          Understand why free trials cancel, using your insights to increase conversions.
        </p>
        <img
          :src="require(`~/assets/images/samples/trial-flow.png`)"
          style="height: auto;width: 100%;margin-top:1em;"
        />
        <p class="text-2xl md:text-3xl mt-4 text-brand-brown">
          When free trials lapse,
          <span class="text-brand-black">Churnkey tracks why and notifies you so you can follow up.</span>
          Churnkey can event present relevant offers to trials, enticing them to stay.
        </p>
      </div>
    </section>
    <section class="pt-2 font-semibold tracking-tight">
      <div class="container max-w-screen-lg mx-auto">
        <logo-divider class="pb-8" />
        <p class="text-brand-red text-4xl md:text-4xl leading-snug">No Code Required</p>
        <p class="text-3xl md:text-3xl leading-snug mt-2">
          Deploy changes, tweak branding, rewrite copy, create new offers. All on your own.
        </p>
        <img
          :src="require(`~/assets/images/samples/flow-creation.png`)"
          style="height: auto;width: 100%;margin-top:1em;"
        />
        <p class="text-2xl md:text-3xl mt-4 text-brand-brown">
          Connect your Stripe account, copy and paste Churnkey's code snippet, and that's it. No more engineering help
          required.
          <span class="text-brand-black">Build and modify your offboarding experience</span>
          whenever you need to.
        </p>
      </div>
    </section>
    <section class="py-16">
      <call-to-action></call-to-action>
    </section>
  </div>
</template>

<script>
import Features from '@/components/UI/Features.vue';
import IconCard from '@/components/UI/IconCard.vue';
import CallToAction from '@/components/UI/CallToAction.vue';
import LogoDivider from '@/components/UI/LogoDivider.vue';
import RevenueProjection from '@/components/UI/RevenueProjection.vue';
import WaitlistSignUp from '@/components/UI/WaitlistSignUp.vue';

const meta = {
  title: `Churnkey | Unlock your company’s revenue potential.`,
  description: `Churnkey handles the heavy lifting for your SaaS's offboarding experience. One line of code cuts churn in minutes thanks to dynamic deals, session recording, insights and more. Book a demo or try it free.`,
  image: 'https://churnkey.co/img/og-image.jpg',
};

export default {
  name: 'Home',
  components: {
    IconCard,
    LogoDivider,
    RevenueProjection,
    CallToAction,
    Features,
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

