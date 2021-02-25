<template>
  <div>
    <!-- Hero -->
    <section class="relative pb-32 pt-10 bg-no-repeat bg-cover" :style="{ backgroundImage: 'url(' + require('~/assets/images/brand/flow-bg.svg') + ')' }">
      <div class="mx-auto max-w-screen-2xl w-full pt-16 pb-20 text-center lg:text-left flex">
        <div class="px-4 lg:w-1/2 sm:px-8 xl:pr-16">
          <img
            class="h-10"
            :src="require(`~/assets/images/brand/badge-stripe-verified.svg`)"
            alt="Churnkey is a stripe verified partner"
          />
          <h1 class="text-4xl md:text-5xl tracking-tight font-semibold text-brand-black my-5 leading-tight">
            Keep more customers.
          </h1>
          <p
            class="tracking-tight mt-4 pb-8 text-2xl leading-snug font-medium text-brand-brown max-w-screen-lg mx-auto"
          >
            Churnkey <span class="text-brand-blue">reduces SaaS churn up to 42%</span>
            with personalized cancellation experiences. Implement in clicks,
            <span class="text-brand-blue">not dev hours.</span>
          </p>
          <div class="">
            <a href="https://app.churnkey.co/register">
              <ck-button size="lg">
                <span class="px-4 text-center text-xl font-semibold">
                  Get Started for Free <font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
                </span>
              </ck-button>
            </a>
            <a href="https://app.churnkey.co/register" class="ml-0 sm:ml-2 mt-4 sm:mt-0">
              <ck-button size="lg" bg="bg-transparent" color="text-brand-blue" border="border-brand-gray-blue">
                <span class="px-4 text-center text-xl font-semibold text-brand-blue">
                  Learn More
                </span>
              </ck-button>
            </a>
            <div class="text-brand-brown mt-10 mb-4 text-lg">
              <div>
                <font-awesome-icon :icon="['fas', 'check']" class="mr-2" />
                Start immediately with a 2x money-back guarantee
              </div>
              <div class="mt-2">
                <font-awesome-icon :icon="['fas', 'check']" class="mr-2" />
                No contracts, so cancel anytime
              </div>
            </div>
          </div>
        </div>
        <div class="lg:w-1/2">
          <img
            class="px-6 w-full"
            :src="require(`~/assets/images/samples/dashboard-hero-large.svg`)"
            alt="Preview of Churnkey dashboard"
          />
        </div>
      </div>
    </section>

    <!-- Testimonial -->
    <section>
      <div class="container max-w-screen-lg my-24">
        <div class="grid grid-cols-4">
          <div class="flex justify-center">
            <img class="rounded-full max-h-28" :src="require(`~/assets/images/people/oneup-headshot.png`)" />
          </div>

          <div class="col-span-3 text">
            <p class="text-xl font-semibold">
              Honestly, Churnkey is easily worth the cost for its cancellation feedback alone. We been able to gain so much insight into why users want to cancel so we can add features or fix issues.
            </p>

            <div class="flex justify-between mt-4">
              <div class="text-brand-brown font-semibold">
                Davis Baer, <br>
                Co-founder of OneUp
              </div>

              <div>
                <img :src="require(`~/assets/images/brand/quotation-mark.svg`)" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Stripe Connect -->
    <section>
      <div class="container max-w-screen-xl my-32 px-40">
        <p class="text-4xl font-semibold">
          Churnkey is a cancellation experience <span class="text-brand-purple">your customers will love</span> while helping you <span class="text-brand-green">build a build a bigger SaaS business</span>.
          Present personalized offers, build unique customer flows, deploy subscription pauses, all while editing on the fly without touching code.
          Here's how it works 👇
        </p>
      </div>

      <div class="container max-w-screen-xl my-32 bg-brand-sand rounded-3xl">
        <div class="container text-center max-w-3xl pt-12">
          <img class="inline" :src="require(`~/assets/images/brand/stripe-to-churnkey.svg`)" />

          <p class="text-xl text-center">
            Connect Stripe and plug Churnkey into your Cancel button. <br class="hidden md:block">
            It takes only minutes.
          </p>

          <img class="inline mt-8 mb-12" :src="require(`~/assets/images/brand/squiggle.svg`)" />
        </div>

        <div class="container max-w-6xl">
          <div class="md:grid md:grid-cols-5 text-xl">
            <div class="col-span-2 mb-36">
              <img class="min-w-full" :src="require(`~/assets/images/brand/cancel-start-large.svg`)" />

              <p>
                When a customer attempts to cancel their subscription, your custom-built Churnkey flow launches.
              </p>
            </div>

            <div class="hidden md:block relative">
              <img class="min-w-full absolute -ml-4 top-24" style="width: 120%; max-width: none !important" :src="require(`~/assets/images/brand/connector-cancel-to-offer.svg`)" />
              <img class="w-32 absolute bottom-0 -mb-4 right-4" :src="require(`~/assets/images/brand/connector-offer-to-sankey.svg`)" />
            </div>

            <div class="col-span-2 mb-16 mt-32">
              <img class="min-w-full" :src="require(`~/assets/images/brand/personalized-offers.svg`)" />

              <p>
                Personalized offers are dynamically presented based on customer history and the rules you define.
              </p>
            </div>

            <div class="col-span-3 mb-16">
              <img class="md:hidden" :src="require(`~/assets/images/brand/partial-sankey-small.svg`)" />
              <img class="hidden md:block" :src="require(`~/assets/images/brand/sankey-partial-dash.svg`)" />

              <p>
                Track your reduced churn, the customers you’ve won back, which offers perform best, why customers leave, and more.
                See who's thinking of leaving and which cohorts are more or less receptive to certain offers.
              </p>
            </div>

            <div class="col-span-2 mb-16">
              <img :src="require(`~/assets/images/brand/recording-large.svg`)" />

              <p>
                Play back every cancellation session in real-time as if you witnessed it real-time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Main content -->
    <section>
      <p>
        A cancellation is an opportunity to craft a better relationship between your company and its customers. Find something that works better for them. And for you.
      </p>

      <video controls class="mt-4">
        <source src="~/assets/demo-session.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <p>
        Go ahead. Experience a Churnkey cancellation flow all for yourself.
      </p>

      <img :src="require(`~/assets/images/brand/squiggle.svg`)" />

      <p>
        Churnkey is already protecting $10 million in ARR and it’s growing every day. So how do we do it?
      </p>

      <logo-divider class="pb-4" />
    </section>

    <section class="py-8">
      <div class="container max-w-screen-lg text-center">
        <h1 class="text-5xl md:text-6xl tracking-tight font-bold text-brand-black my-5 leading-tight">
          Keep more customers.
        </h1>
        <p class="tracking-tight mt-4 pb-8 text-3xl leading-snug font-medium text-brand-brown max-w-screen-lg mx-auto">
          Churnkey helps you
          <span class="text-green-500">retain more customers</span> with customized offboarding experiences. Implement
          in clicks, <span class="text-brand-red">not dev hours</span>.
        </p>
        <div class="my-4">
          <a href="https://app.churnkey.co/register">
            <ck-button size="lg">
              <span class="px-12 text-center py-1 text-xl font-medium">
                Get Started Now →
              </span>
            </ck-button>
          </a>
          <p class="text-xl text-brand-brown mx-auto max-w-screen-md mt-10 mb-4">
            Get started with special pricing and personal onboarding. Join the SaaS companies who already trust Churnkey
            to protect over $3M in ARR.
          </p>
        </div>
      </div>
    </section>
    <section class="pt-6 pb-8">
      <div class="container max-w-screen-lg">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="text-brand-black text-xl">
            <icon-card :icon="['fab', 'stripe']" color="#FF715B">Connect your Stripe account.</icon-card>
          </div>
          <div class="text-brand-black text-xl">
            <icon-card :icon="['fas', 'shapes']" color="#F7B200">Build your custom offboarding flow.</icon-card>
          </div>
          <div class="text-brand-black text-xl">
            <icon-card :icon="['fas', 'code']" color="#28A671">Copy and paste a small amount of code.</icon-card>
          </div>
        </div>
        <div class="pt-16 pb-4 tracking-tight">
          <p class="text-3xl md:text-4xl leading-snug font-semibold text-brand-brown max-w-screen-md mx-auto">
            <span class="text-brand-black">Churn is the compound interest of any SaaS business.</span>
            If you can't reduce cancellations, you're permanently capping your growth.
            <span>So, you're trying it all:</span>
            crafting custom cancellation flows, installing live chat widgets, hiring service reps, crafting win-back
            email campaigns.
            <span class="text-brand-black">It's a lot of work. And a lot of it isn't working.</span>
          </p>
        </div>
      </div>
    </section>
    <section class="pt-16 tracking-tight">
      <div class="container max-w-screen-lg">
        <div class="text-center">
          <p class="text-4xl md:text-5xl text-brand-blue font-bold mb-6">Even just a</p>
          <font-awesome-layers full-width class="fa-10x fa-fw">
            <font-awesome-icon :icon="['fas', 'circle']" class="text-brand-blue" />
            <font-awesome-layers-text
              :style="{ color: 'white', fontWeight: 'bold' }"
              transform="shrink-10"
              value="1%"
            ></font-awesome-layers-text>
          </font-awesome-layers>
          <p class="text-3xl md:text-4xl text-brand-blue font-semibold my-6 mx-auto max-w-screen-sm">
            reduction in churn can transform your business' earning potential.
          </p>
          <img
            :src="require(`~/assets/images/samples/green-down-arrow.png`)"
            class="text-center mx-auto my-8"
            style="height: 92px; width: 64px;"
          />
        </div>
      </div>
    </section>
    <section class="py-16">
      <div class="container">
        <div class="container max-w-screen-lg mx-auto">
          <p class="text-3xl md:text-4xl leading-snug font-semibold tracking-tight text-brand-brown">
            <span class="text-brand-black">How much bigger could your business be?</span>
            On average, Churnkey retains 30% more of your customers.
          </p>
        </div>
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
        <p class="text-brand-red text-4xl md:text-4xl leading-snug">Living Insights</p>
        <p class="text-3xl md:text-3xl leading-snug mt-2">
          See why customers leave, which deals they take, and who's most at risk.
        </p>
        <img
          :src="require(`~/assets/images/samples/cancel-flow-diagram.png`)"
          style="height: auto;width: 100%;margin-top:1em;"
        />
        <p class="text-2xl md:text-3xl mt-4 text-brand-brown">
          See how healthy your customer base is at a glance. Understand the top reasons
          <span class="text-brand-black">why they leave</span>
          your product and
          <span class="text-brand-black">what made them stay</span>. Keep an eye on accounts that seem to be thinking
          about leaving.
        </p>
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
import IconCard from '@/components/UI/IconCard.vue';
import CallToAction from '@/components/UI/CallToAction.vue';
import LogoDivider from '@/components/UI/LogoDivider.vue';
import RevenueProjection from '@/components/UI/RevenueProjection.vue';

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
