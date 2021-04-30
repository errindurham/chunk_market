<template>
  <div>
    <div class="pt-12 sm:pt-16 lg:pt-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <h2 class="font-bold text-3xl text-brand-black sm:text-4xl lg:text-5xl">
            ROI Guaranteed.
          </h2>
          <p class="mt-3 text-2xl text-brand-brown max-w-3xl mx-auto">
            Unlock your company's revenue potential.
          </p>
        </div>
      </div>
    </div>
    <pricing-table />
    <section>
      <Testimonial :image="require(`~/assets/images/people/impeccable-investor-headshot.jpg`)">
        Over the last 45 days, I've been able to lower churn by over 40% thanks to Churnkey's cancellation survey and
        win-back offers. As a super busy CEO, I love how simple Churnkey makes it to integrate, manage, and track. I'm
        just surprised my churn has dropped that fast.

        <template v-slot:author>
          Austin Bouley, <br />
          CEO of Impeccable Investor
        </template>
      </Testimonial>
    </section>
    <div class="container max-w-7xl pb-12 mt-4 sm:mt-8 sm:pb-16 lg:pb-20">
      <h2 class="text-2xl text-brand-black font-bold mb-4">FAQs</h2>
      <div class="mt-4">
        <el-collapse v-model="activeFaq">
          <el-collapse-item class="my-2" name="1">
            <template slot="title">
              <p class="text-lg font-medium text-brand-black">
                What payment providers do you support?
              </p>
            </template>
            <div class="text-base mt-2 text-gray-600">
              Currently we support Stripe and will be rolling out support for Recurly, Braintree, and others very soon.
              If you're using one of those, let us know and we'll try to give you a better ETA.
            </div>
          </el-collapse-item>
          <el-collapse-item class="my-2" name="2">
            <template slot="title">
              <p class="text-lg font-medium text-brand-black">
                When can I start using Churnkey for my SaaS?
              </p>
            </template>
            <div class="text-base mt-2 text-gray-600">
              Right away. Simply create an account, subscribe to a plan, and follow our quick start guide.
            </div>
          </el-collapse-item>
          <el-collapse-item class="my-2" title="" name="3">
            <template slot="title">
              <p class="text-lg font-medium text-brand-black">
                Will you help me set it up?
              </p>
            </template>
            <div class="text-base mt-2 text-gray-600">
              Absolutely. We're prompt to answer any questions and we'll even setup a call to walk you through the
              install.
            </div>
          </el-collapse-item>
          <el-collapse-item class="my-2" title="Can I talk with you about Churnkey now?" name="4">
            <template slot="title">
              <p class="text-lg font-medium text-brand-black">
                Can I talk with you about Churnkey now?
              </p>
            </template>
            <div class="text-base mt-2 text-gray-600">
              Of course. Chat with us using the yellow button in the bottom right of this page.
            </div>
          </el-collapse-item>
        </el-collapse>
      </div>
    </div>
  </div>
</template>

<script>
import PricingTable from '@/components/UI/PricingTable.vue';
import Testimonial from '@/components/UI/Testimonial.vue';

const meta = {
  title: `Churnkey | Pricing`,
  description:
    'We built Churnkey for our existing SaaS businesses, so we know what we would pay for it. But join our waitlist for an opportunity to help us craft the perfect product & pricing.',
  image: 'https://churnkey.co/img/og-image.jpg',
};

export default {
  name: 'Pricing',
  components: {
    PricingTable,
    Testimonial,
  },
  data() {
    return {
      activeFaq: [],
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
        { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
        { hid: 'twitter:title', name: 'twitter:title', content: meta.title },
        { hid: 'twitter:description', name: 'twitter:description', content: meta.description },
        { hid: 'twitter:image', name: 'twitter:image', content: meta.image },
      ],
    };
  },
};
</script>
