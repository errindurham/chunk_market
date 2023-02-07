<template>
  <div>
    <div class="relative">
      <!-- Hero Content -->
      <div class="pt-12 sm:pt-16 lg:pt-20 pb-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center">
            <p class="text-xl text-brand-red font-semibold">
              Integrations
            </p>

            <h2 class="font-bold text-3xl text-brand-black sm:text-4xl lg:text-5xl">
              We play nice with your retention ecosystem.
            </h2>

            <p class="mt-4 mb-8 text-2xl text-brand-brown max-w-5xl mx-auto font-medium">
              Churnkey integrates with a number of payment processors, billing providers, and CRM tools. Don't see what you need?
              <a class="text-brand-blue" @click="scheduleCall">Let's talk</a>.
            </p>

            <a href="https://app.churnkey.co/register">
              <ck-button size="lg" class="max-w-full text-center text-xl font-semibold">
                Keep More Customers &nbsp;
                <span class="animate-arrow">
                  <font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
                </span>
              </ck-button>
            </a>
          </div>
        </div>
      </div>
    </div>

    <!-- Integrations Grid -->
    <!-- This example requires Tailwind CSS v2.0+ -->
    <div class="container max-w-screen-xl mt-8 mb-16 lg:px-36">
      <div class="mt-16 sm:mt-20">
          <ul role="list"
              class="grid grid-cols-1 gap-x-12 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
              <li class="group relative flex flex-col items-start">
                <img alt="" src="/images/integrations/stripe-slate.svg" decoding="async" data-nimg="1" class="w-24 mt-4" loading="lazy" style="color:transparent"/>
                  <h2 class="mt-6 text-base font-semibold text-brand-black">
                      <div class="absolute -inset-y-6 -inset-x-4 z-0 scale-95 bg-brand-light-sand opacity-0 transition group-hover:scale-100 group-hover:opacity-100 sm:-inset-x-6 sm:rounded-2xl">
                      </div>
                      <a href="/integrations/stripe/"><span class="absolute -inset-y-6 -inset-x-4 z-20 sm:-inset-x-6 sm:rounded-2xl"></span><span class="relative z-10 text-brand-black">Stripe</span></a>
                  </h2>
                  <p class="relative z-10 mt-2 text-sm text-brand-brown">
                      Connect to Stripe and you'll unlock boosted revenue, dynamic offers, payment recovery, customer timelines, and more.
                  </p>
                  <p class="relative z-10 mt-6 flex text-sm font-medium text-brand-blue transition group-hover:text-brand-green">
                    <svg width="20" height="20" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="16" cy="16" r="16" fill="#B4FFE0"/>
                      <path fill-rule="evenodd" clip-rule="evenodd" d="M9.14307 14.1426C9.14307 11.3812 11.3624 9.14258 14.1431 9.14258C16.9045 9.14258 19.1431 11.3619 19.1431 14.1426C19.1431 16.904 16.9237 19.1426 14.1431 19.1426C11.3816 19.1426 9.14307 16.9233 9.14307 14.1426Z" fill="#28A671" fill-opacity="0.8"/>
                      <path fill-rule="evenodd" clip-rule="evenodd" d="M13.1431 19.1426C13.1431 16.3812 15.3624 14.1426 18.1431 14.1426C20.9045 14.1426 23.1431 16.3619 23.1431 19.1426C23.1431 21.904 20.9237 24.1426 18.1431 24.1426C15.3816 24.1426 13.1431 21.9233 13.1431 19.1426Z" fill="#063622" fill-opacity="0.8"/>
                    </svg>

                      <span class="ml-2">Explore Stripe Integration</span>
                  </p>
                </li>
                <li class="group relative flex flex-col items-start">
                <img alt="" src="/images/integrations/chargebee.svg" decoding="async" data-nimg="1" class="w-28 mt-4" loading="lazy" style="color:transparent"/>
                <h2 class="mt-6 text-base font-semibold text-brand-black">
                    <div class="absolute -inset-y-6 -inset-x-4 z-0 scale-95 bg-brand-light-sand opacity-0 transition group-hover:scale-100 group-hover:opacity-100 sm:-inset-x-6 sm:rounded-2xl">
                    </div>
                    <a href="/integrations/chargebee/"><span class="absolute -inset-y-6 -inset-x-4 z-20 sm:-inset-x-6 sm:rounded-2xl"></span><span class="relative z-10 text-brand-black">Chargebee</span></a>
                </h2>
                <p class="relative z-10 mt-2 text-sm text-brand-brown">
                  Connect to Chargebee and you'll unlock boosted revenue, dynamic offers, customer timelines, and more.
                </p>
                <p class="relative z-10 mt-6 flex text-sm font-medium text-brand-blue transition group-hover:text-brand-green">
                  <svg width="20" height="20" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="16" cy="16" r="16" fill="#B4FFE0"/>
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M9.14307 14.1426C9.14307 11.3812 11.3624 9.14258 14.1431 9.14258C16.9045 9.14258 19.1431 11.3619 19.1431 14.1426C19.1431 16.904 16.9237 19.1426 14.1431 19.1426C11.3816 19.1426 9.14307 16.9233 9.14307 14.1426Z" fill="#28A671" fill-opacity="0.8"/>
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M13.1431 19.1426C13.1431 16.3812 15.3624 14.1426 18.1431 14.1426C20.9045 14.1426 23.1431 16.3619 23.1431 19.1426C23.1431 21.904 20.9237 24.1426 18.1431 24.1426C15.3816 24.1426 13.1431 21.9233 13.1431 19.1426Z" fill="#063622" fill-opacity="0.8"/>
                  </svg>

                    <span class="ml-2">Explore Chargebee Integration</span>
                </p>
              </li>     
              <li class="group relative flex flex-col items-start">
                <img alt="" src="/images/integrations/braintree.svg" decoding="async" data-nimg="1" class="w-32 mt-4" loading="lazy" style="color:transparent"/>
                <h2 class="mt-6 text-base font-semibold text-brand-black">
                    <div class="absolute -inset-y-6 -inset-x-4 z-0 scale-95 bg-brand-light-sand opacity-0 transition group-hover:scale-100 group-hover:opacity-100 sm:-inset-x-6 sm:rounded-2xl">
                    </div>
                    <a href="/integrations/braintree/"><span class="absolute -inset-y-6 -inset-x-4 z-20 sm:-inset-x-6 sm:rounded-2xl"></span><span class="relative z-10 text-brand-black">Braintree</span></a>
                </h2>
                <p class="relative z-10 mt-2 text-sm text-brand-brown">
                    Connect to Braintree and you'll unlock boosted revenue, dynamic offers, customer timelines, and more.
                </p>
                <p class="relative z-10 mt-6 flex text-sm font-medium text-brand-blue transition group-hover:text-brand-green">
                  <svg width="20" height="20" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="16" cy="16" r="16" fill="#B4FFE0"/>
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M9.14307 14.1426C9.14307 11.3812 11.3624 9.14258 14.1431 9.14258C16.9045 9.14258 19.1431 11.3619 19.1431 14.1426C19.1431 16.904 16.9237 19.1426 14.1431 19.1426C11.3816 19.1426 9.14307 16.9233 9.14307 14.1426Z" fill="#28A671" fill-opacity="0.8"/>
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M13.1431 19.1426C13.1431 16.3812 15.3624 14.1426 18.1431 14.1426C20.9045 14.1426 23.1431 16.3619 23.1431 19.1426C23.1431 21.904 20.9237 24.1426 18.1431 24.1426C15.3816 24.1426 13.1431 21.9233 13.1431 19.1426Z" fill="#063622" fill-opacity="0.8"/>
                  </svg>

                    <span class="ml-2">Explore Braintree Integration</span>
                </p>
              </li>  
              <li class="group relative flex flex-col items-start">
                <img alt="" src="/images/integrations/paddle.svg" decoding="async" data-nimg="1" class="w-28 mt-4" loading="lazy" style="color:transparent"/>
                  <h2 class="mt-6 text-base font-semibold text-brand-black">
                      <div class="absolute -inset-y-6 -inset-x-4 z-0 scale-95 bg-brand-light-sand opacity-0 transition group-hover:scale-100 group-hover:opacity-100 sm:-inset-x-6 sm:rounded-2xl">
                      </div>
                      <a href="/integrations/paddle/"><span class="absolute -inset-y-6 -inset-x-4 z-20 sm:-inset-x-6 sm:rounded-2xl"></span><span class="relative z-10 text-brand-black">Paddle</span></a>
                  </h2>
                  <p class="relative z-10 mt-2 text-sm text-brand-brown">
                    Connect to Paddle and you'll unlock boosted revenue, dynamic offers, customer timelines, and more.
                  </p>
                  <p class="relative z-10 mt-6 flex text-sm font-medium text-brand-blue transition group-hover:text-brand-green">
                    <svg width="20" height="20" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="16" cy="16" r="16" fill="#B4FFE0"/>
                      <path fill-rule="evenodd" clip-rule="evenodd" d="M9.14307 14.1426C9.14307 11.3812 11.3624 9.14258 14.1431 9.14258C16.9045 9.14258 19.1431 11.3619 19.1431 14.1426C19.1431 16.904 16.9237 19.1426 14.1431 19.1426C11.3816 19.1426 9.14307 16.9233 9.14307 14.1426Z" fill="#28A671" fill-opacity="0.8"/>
                      <path fill-rule="evenodd" clip-rule="evenodd" d="M13.1431 19.1426C13.1431 16.3812 15.3624 14.1426 18.1431 14.1426C20.9045 14.1426 23.1431 16.3619 23.1431 19.1426C23.1431 21.904 20.9237 24.1426 18.1431 24.1426C15.3816 24.1426 13.1431 21.9233 13.1431 19.1426Z" fill="#063622" fill-opacity="0.8"/>
                    </svg>

                      <span class="ml-2">Explore Paddle Integration</span>
                  </p>
                </li>
                <li class="group relative flex flex-col items-start">
                    <img alt="" src="/images/integrations/zuora.svg" decoding="async" data-nimg="1" class="w-24 mt-4" loading="lazy" style="color:transparent"/>
                  <h2 class="mt-6 text-base font-semibold text-brand-black">
                      <div class="absolute -inset-y-6 -inset-x-4 z-0 scale-95 bg-brand-light-sand opacity-0 transition group-hover:scale-100 group-hover:opacity-100 sm:-inset-x-6 sm:rounded-2xl">
                      </div>
                      <a href="/integrations/zuora/"><span class="absolute -inset-y-6 -inset-x-4 z-20 sm:-inset-x-6 sm:rounded-2xl"></span><span class="relative z-10 text-brand-black">Zuora</span></a>
                  </h2>
                  <p class="relative z-10 mt-2 text-sm text-brand-brown">
                    Connect to Zuora and you'll unlock boosted revenue, dynamic offers, customer timelines, and more.
                  </p>
                  <p class="relative z-10 mt-6 flex text-sm font-medium text-brand-blue transition group-hover:text-brand-green">
                    <svg width="20" height="20" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="16" cy="16" r="16" fill="#B4FFE0"/>
                      <path fill-rule="evenodd" clip-rule="evenodd" d="M9.14307 14.1426C9.14307 11.3812 11.3624 9.14258 14.1431 9.14258C16.9045 9.14258 19.1431 11.3619 19.1431 14.1426C19.1431 16.904 16.9237 19.1426 14.1431 19.1426C11.3816 19.1426 9.14307 16.9233 9.14307 14.1426Z" fill="#28A671" fill-opacity="0.8"/>
                      <path fill-rule="evenodd" clip-rule="evenodd" d="M13.1431 19.1426C13.1431 16.3812 15.3624 14.1426 18.1431 14.1426C20.9045 14.1426 23.1431 16.3619 23.1431 19.1426C23.1431 21.904 20.9237 24.1426 18.1431 24.1426C15.3816 24.1426 13.1431 21.9233 13.1431 19.1426Z" fill="#063622" fill-opacity="0.8"/>
                    </svg>

                      <span class="ml-2">Explore Zuora Integration</span>
                  </p>
                </li>                
                <li class="group relative flex flex-col items-start">
                  <img alt="" src="/images/integrations/slack.svg" decoding="async" data-nimg="1" class="w-28 mt-4" loading="lazy" style="color:transparent"/>
                  <h2 class="mt-6 text-base font-semibold text-brand-black">
                      <div class="absolute -inset-y-6 -inset-x-4 z-0 scale-95 bg-brand-light-sand opacity-0 transition group-hover:scale-100 group-hover:opacity-100 sm:-inset-x-6 sm:rounded-2xl">
                      </div>
                      <a href="/integrations/slack/"><span class="absolute -inset-y-6 -inset-x-4 z-20 sm:-inset-x-6 sm:rounded-2xl"></span><span class="relative z-10 text-brand-black">Slack</span></a>
                  </h2>
                  <p class="relative z-10 mt-2 text-sm text-brand-brown">
                    Connect to Slack and your team can experience cancel flow sessions as they happen in a dedicated channel.
                  </p>
                  <p class="relative z-10 mt-6 flex text-sm font-medium text-brand-blue transition group-hover:text-brand-green">
                    <svg width="20" height="20" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="16" cy="16" r="16" fill="#B4FFE0"/>
                      <path fill-rule="evenodd" clip-rule="evenodd" d="M9.14307 14.1426C9.14307 11.3812 11.3624 9.14258 14.1431 9.14258C16.9045 9.14258 19.1431 11.3619 19.1431 14.1426C19.1431 16.904 16.9237 19.1426 14.1431 19.1426C11.3816 19.1426 9.14307 16.9233 9.14307 14.1426Z" fill="#28A671" fill-opacity="0.8"/>
                      <path fill-rule="evenodd" clip-rule="evenodd" d="M13.1431 19.1426C13.1431 16.3812 15.3624 14.1426 18.1431 14.1426C20.9045 14.1426 23.1431 16.3619 23.1431 19.1426C23.1431 21.904 20.9237 24.1426 18.1431 24.1426C15.3816 24.1426 13.1431 21.9233 13.1431 19.1426Z" fill="#063622" fill-opacity="0.8"/>
                    </svg>

                      <span class="ml-2">Explore Slack Integration</span>
                  </p>
                </li>
                <li class="group relative flex flex-col items-start">
                  <img alt="" src="/images/integrations/ck-api.svg" decoding="async" data-nimg="1" class="w-28 mt-4" loading="lazy" style="color:transparent"/>
                  <h2 class="mt-6 text-base font-semibold text-brand-black">
                      <div class="absolute -inset-y-6 -inset-x-4 z-0 scale-95 bg-brand-light-sand opacity-0 transition group-hover:scale-100 group-hover:opacity-100 sm:-inset-x-6 sm:rounded-2xl">
                      </div>
                      <a href="/integrations/churnkey-api/"><span class="absolute -inset-y-6 -inset-x-4 z-20 sm:-inset-x-6 sm:rounded-2xl"></span><span class="relative z-10 text-brand-black">Churnkey API</span></a>
                  </h2>
                  <p class="relative z-10 mt-2 text-sm text-brand-brown">
                    Churnkey's private APIs can stream custom events into your data warehouses, databases, and data lakes.
                  </p>
                  <p class="relative z-10 mt-6 flex text-sm font-medium text-brand-blue transition group-hover:text-brand-green">
                    <svg width="20" height="20" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="16" cy="16" r="16" fill="#B4FFE0"/>
                      <path fill-rule="evenodd" clip-rule="evenodd" d="M9.14307 14.1426C9.14307 11.3812 11.3624 9.14258 14.1431 9.14258C16.9045 9.14258 19.1431 11.3619 19.1431 14.1426C19.1431 16.904 16.9237 19.1426 14.1431 19.1426C11.3816 19.1426 9.14307 16.9233 9.14307 14.1426Z" fill="#28A671" fill-opacity="0.8"/>
                      <path fill-rule="evenodd" clip-rule="evenodd" d="M13.1431 19.1426C13.1431 16.3812 15.3624 14.1426 18.1431 14.1426C20.9045 14.1426 23.1431 16.3619 23.1431 19.1426C23.1431 21.904 20.9237 24.1426 18.1431 24.1426C15.3816 24.1426 13.1431 21.9233 13.1431 19.1426Z" fill="#063622" fill-opacity="0.8"/>
                    </svg>

                      <span class="ml-2">Explore Churnkey API</span>
                  </p>
                </li>  
                <li class="group relative flex flex-col items-start">
                  <img alt="" src="/images/brand/nav-webhooks.svg" decoding="async" data-nimg="1" class="w-14 mt-4" loading="lazy" style="color:transparent"/>
                  <h2 class="mt-6 text-base font-semibold text-brand-black">
                      <div class="absolute -inset-y-6 -inset-x-4 z-0 scale-95 bg-brand-light-sand opacity-0 transition group-hover:scale-100 group-hover:opacity-100 sm:-inset-x-6 sm:rounded-2xl">
                      </div>
                      <a href="https://docs.churnkey.co/webhooks"><span class="absolute -inset-y-6 -inset-x-4 z-20 sm:-inset-x-6 sm:rounded-2xl"></span><span class="relative z-10 text-brand-black">Churnkey Webhooks</span></a>
                  </h2>
                  <p class="relative z-10 mt-2 text-sm text-brand-brown">
                    Sync data in and out in real-time with any data source in your retention stack.
                  </p>
                  <p class="relative z-10 mt-6 flex text-sm font-medium text-brand-blue transition group-hover:text-brand-green">
                    <svg width="20" height="20" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="16" cy="16" r="16" fill="#B4FFE0"/>
                      <path fill-rule="evenodd" clip-rule="evenodd" d="M9.14307 14.1426C9.14307 11.3812 11.3624 9.14258 14.1431 9.14258C16.9045 9.14258 19.1431 11.3619 19.1431 14.1426C19.1431 16.904 16.9237 19.1426 14.1431 19.1426C11.3816 19.1426 9.14307 16.9233 9.14307 14.1426Z" fill="#28A671" fill-opacity="0.8"/>
                      <path fill-rule="evenodd" clip-rule="evenodd" d="M13.1431 19.1426C13.1431 16.3812 15.3624 14.1426 18.1431 14.1426C20.9045 14.1426 23.1431 16.3619 23.1431 19.1426C23.1431 21.904 20.9237 24.1426 18.1431 24.1426C15.3816 24.1426 13.1431 21.9233 13.1431 19.1426Z" fill="#063622" fill-opacity="0.8"/>
                    </svg>

                      <span class="ml-2">Explore Churnkey Webhooks</span>
                  </p>
                </li>                      
          </ul>
      </div>
    </div>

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

    <div class="container text-center">
      <nuxt-img loading="lazy" placeholder class="inline mt-4 mb-12" src="/images/brand/squiggle.svg" />
    </div>

    <div class="container max-w-screen-xl mt-8 mb-16 lg:px-36 text-center">
      <p class="text-3xl md:text-4xl font-semibold mb-12">
        Everything Churnkey does for you...
      </p>

      <Features />
    </div>

    <section class="mt-8 pb-16">
      <call-to-action></call-to-action>
    </section>
  </div>
</template>

<script>
import CallToAction from '@/components/UI/CallToAction.vue';
import Features from '@/components/UI/Features.vue';
import Testimonial from '@/components/UI/Testimonial.vue';

const meta = {
  title: `Integrations | Churnkey`,
  description: 'We play nice with your retention ecosystem.',
  image: 'https://churnkey.co/img/og-image-22.jpg',
};

export default {
  name: 'ExampleProduct',
  components: {
    CallToAction,
    Features,
    Testimonial,
  },
  data() {
    return {
      activeFaq: [],
    };
  },
  methods: {
    scheduleCall() {
      // eslint-disable-next-line no-undef
      SavvyCal('open', { link: 'churnkey-team/demo', metadata: { page: window.location.pathname }, theme: 'os' });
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
