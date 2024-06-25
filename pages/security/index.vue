<template>
  <section>
    <main
      class="lg:relative bg-brand-blue max-w-7xl mx-auto xl:rounded-3xl lg:mt-12 lg:bg-decorative-logo-cutoff bg-no-repeat bg-right-top bg-contain"
    >
      <div class="mx-auto max-w-7xl w-full pt-12 pb-12 text-center lg:py-16 lg:text-left">
        <div class="px-8 lg:px-14 lg:w-3/5">
          <div class="mb-4">
            <span
              class="inline-block items-center text-xs lg:text-md font-semibold bg-[#53ADFF] text-[#061650] space-x-1 rounded-full px-3.5 py-1 uppercase"
            >
              Lock in trust, lock out churn
            </span>
          </div>
          <h1 class="text-4xl md:text-5xl font-semibold text-white leading-snug md:leading-normal">
            Retention automation that you can trust.
          </h1>
          <p
            class="mt-12 max-w-md mx-auto text-xl lg:text-2xl text-white md:mt-5 md:max-w-4xl leading-relaxed font-normal"
          >
            Churnkey helps SaaS & other high volume subscription companies retain more subscribers. With over Billions
            in subscription value under our protection, we focus on delivering this promise while maintaining the
            highest levels of security in the industry.
          </p>
          <div class="mt-10 sm:flex sm:justify-center lg:justify-start">
            <div class="rounded-md shadow cursor-pointer">
              <a
                href="/schedule-a-demo/"
                class="cursor-pointer w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-semibold rounded-md hover:text-white bg-[#53ADFF] text-[#061650] hover:bg-[#061650] md:py-4 md:text-lg md:px-10 transition-all ease-in-out duration-200"
              >
                Schedule a Demo
                <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" /> </span>
              </a>
            </div>
          </div>
          <div>
            <div>
              <div
                class="text-white text-sm xl:text-base flex flex-col md:flex-row md:space-x-5 justify-center lg:justify-start font-medium mt-6 text-md text-left mx-auto"
              >
                <div>
                  <span class="text-emerald-400">
                    <font-awesome-icon :icon="['fas', 'check']" class="mr-2" />
                  </span>
                  14-day free trial
                </div>
                <div>
                  <span class="text-emerald-400">
                    <font-awesome-icon :icon="['fas', 'check']" class="mr-2" />
                  </span>
                  Pricing tailored for you
                </div>
                <div>
                  <span class="text-emerald-400">
                    <font-awesome-icon :icon="['fas', 'check']" class="mr-2" />
                  </span>
                  ROI guaranteed
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        class="relative w-full lg:absolute lg:inset-y-0 lg:right-0 lg:w-2/5 lg:h-full lg:grid content-center px-10 pb-10 rounded-tr-3xl rounded-br-3xl hidden"
      >
        <div class="space-y-8">
          <img src="/images/security/shield-tick.svg" alt="" />
        </div>
      </div>
    </main>

    <!-- Integrations Grid -->
    <div class="container max-w-screen-xl mt-8 mb-16 lg:px-36">
      <div class="mt-16 sm:mt-20">
        <div class="mb-16 text-center">
          <p class="font-semibold text-brand-blue">Connect securely with native integrations</p>
          <h2 class="mt-5 text-3xl lg:text-5xl tracking-tight font-semibold">
            We integrate at the heart of subscription stack and take security incredibly seriously.
          </h2>
          <p class="mt-5 text-xl font-medium text-[#5F636F] leading-snug">
            We partner with payment processors to deliver retention automation for subscription companies. We adhere to
            the most rigorous security protocols to ensure our customers and partners are taken care of.
          </p>
        </div>
        <ul role="list" class="grid grid-cols-1 gap-x-12 gap-y-16 sm:grid-cols-2">
          <li class="group relative flex flex-col items-start">
            <img
              alt=""
              src="/images/integrations/stripe-slate.svg"
              decoding="async"
              data-nimg="1"
              class="w-24 mt-4"
              loading="lazy"
              style="color:transparent"
            />
            <h2 class="mt-6 text-base font-semibold text-brand-black">
              <div
                class="absolute -inset-y-6 -inset-x-4 z-0 scale-95 bg-brand-light-sand opacity-0 transition group-hover:scale-100 group-hover:opacity-100 sm:-inset-x-6 sm:rounded-2xl"
              ></div>
              <a href="/integrations/stripe/"
                ><span class="absolute -inset-y-6 -inset-x-4 z-20 sm:-inset-x-6 sm:rounded-2xl"></span
                ><span class="relative z-10 text-brand-black">Stripe</span></a
              >
            </h2>
            <p class="relative z-10 mt-2 text-sm text-brand-brown">
              Connect to Stripe and you'll unlock boosted revenue, dynamic offers, payment recoveries, customer
              timelines, and more.
            </p>
            <p
              class="relative z-10 mt-6 flex text-sm font-medium text-brand-blue transition group-hover:text-brand-green"
            >
              <svg width="20" height="20" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="16" cy="16" r="16" fill="#B4FFE0" />
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M9.14307 14.1426C9.14307 11.3812 11.3624 9.14258 14.1431 9.14258C16.9045 9.14258 19.1431 11.3619 19.1431 14.1426C19.1431 16.904 16.9237 19.1426 14.1431 19.1426C11.3816 19.1426 9.14307 16.9233 9.14307 14.1426Z"
                  fill="#28A671"
                  fill-opacity="0.8"
                />
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M13.1431 19.1426C13.1431 16.3812 15.3624 14.1426 18.1431 14.1426C20.9045 14.1426 23.1431 16.3619 23.1431 19.1426C23.1431 21.904 20.9237 24.1426 18.1431 24.1426C15.3816 24.1426 13.1431 21.9233 13.1431 19.1426Z"
                  fill="#063622"
                  fill-opacity="0.8"
                />
              </svg>

              <span class="ml-2">Explore Stripe Integration</span>
            </p>
          </li>
          <li class="group relative flex flex-col items-start">
            <img
              alt=""
              src="/images/integrations/paddle.svg"
              decoding="async"
              data-nimg="1"
              class="w-28 mt-4"
              loading="lazy"
              style="color:transparent"
            />
            <h2 class="mt-6 text-base font-semibold text-brand-black">
              <div
                class="absolute -inset-y-6 -inset-x-4 z-0 scale-95 bg-brand-light-sand opacity-0 transition group-hover:scale-100 group-hover:opacity-100 sm:-inset-x-6 sm:rounded-2xl"
              ></div>
              <a href="/integrations/paddle/"
                ><span class="absolute -inset-y-6 -inset-x-4 z-20 sm:-inset-x-6 sm:rounded-2xl"></span
                ><span class="relative z-10 text-brand-black">Paddle</span></a
              >
            </h2>
            <p class="relative z-10 mt-2 text-sm text-brand-brown">
              Connect to Paddle and you'll unlock boosted revenue, dynamic offers, customer timelines, and more.
            </p>
            <p
              class="relative z-10 mt-6 flex text-sm font-medium text-brand-blue transition group-hover:text-brand-green"
            >
              <svg width="20" height="20" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="16" cy="16" r="16" fill="#B4FFE0" />
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M9.14307 14.1426C9.14307 11.3812 11.3624 9.14258 14.1431 9.14258C16.9045 9.14258 19.1431 11.3619 19.1431 14.1426C19.1431 16.904 16.9237 19.1426 14.1431 19.1426C11.3816 19.1426 9.14307 16.9233 9.14307 14.1426Z"
                  fill="#28A671"
                  fill-opacity="0.8"
                />
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M13.1431 19.1426C13.1431 16.3812 15.3624 14.1426 18.1431 14.1426C20.9045 14.1426 23.1431 16.3619 23.1431 19.1426C23.1431 21.904 20.9237 24.1426 18.1431 24.1426C15.3816 24.1426 13.1431 21.9233 13.1431 19.1426Z"
                  fill="#063622"
                  fill-opacity="0.8"
                />
              </svg>

              <span class="ml-2">Explore Paddle Integration</span>
            </p>
          </li>
          <li class="group relative flex flex-col items-start">
            <img
              alt=""
              src="/images/integrations/braintree.svg"
              decoding="async"
              data-nimg="1"
              class="w-40 mt-4"
              loading="lazy"
              style="color:transparent"
            />
            <h2 class="mt-6 text-base font-semibold text-brand-black">
              <div
                class="absolute -inset-y-6 -inset-x-4 z-0 scale-95 bg-brand-light-sand opacity-0 transition group-hover:scale-100 group-hover:opacity-100 sm:-inset-x-6 sm:rounded-2xl"
              ></div>
              <a href="/integrations/braintree/"
                ><span class="absolute -inset-y-6 -inset-x-4 z-20 sm:-inset-x-6 sm:rounded-2xl"></span
                ><span class="relative z-10 text-brand-black">Braintree</span></a
              >
            </h2>
            <p class="relative z-10 mt-2 text-sm text-brand-brown">
              Connect to Braintree and you'll unlock boosted revenue, dynamic offers, customer timelines, and more.
            </p>
            <p
              class="relative z-10 mt-6 flex text-sm font-medium text-brand-blue transition group-hover:text-brand-green"
            >
              <svg width="20" height="20" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="16" cy="16" r="16" fill="#B4FFE0" />
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M9.14307 14.1426C9.14307 11.3812 11.3624 9.14258 14.1431 9.14258C16.9045 9.14258 19.1431 11.3619 19.1431 14.1426C19.1431 16.904 16.9237 19.1426 14.1431 19.1426C11.3816 19.1426 9.14307 16.9233 9.14307 14.1426Z"
                  fill="#28A671"
                  fill-opacity="0.8"
                />
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M13.1431 19.1426C13.1431 16.3812 15.3624 14.1426 18.1431 14.1426C20.9045 14.1426 23.1431 16.3619 23.1431 19.1426C23.1431 21.904 20.9237 24.1426 18.1431 24.1426C15.3816 24.1426 13.1431 21.9233 13.1431 19.1426Z"
                  fill="#063622"
                  fill-opacity="0.8"
                />
              </svg>

              <span class="ml-2">Explore Braintree Integration</span>
            </p>
          </li>
          <li class="group relative flex flex-col items-start">
            <img
              alt=""
              src="/images/integrations/chargebee/logo-chargebee-new.svg"
              decoding="async"
              data-nimg="1"
              class="w-56 mt-4"
              loading="lazy"
              style="color:transparent"
            />
            <h2 class="mt-6 text-base font-semibold text-brand-black">
              <div
                class="absolute -inset-y-6 -inset-x-4 z-0 scale-95 bg-brand-light-sand opacity-0 transition group-hover:scale-100 group-hover:opacity-100 sm:-inset-x-6 sm:rounded-2xl"
              ></div>
              <a href="/integrations/chargebee/"
                ><span class="absolute -inset-y-6 -inset-x-4 z-20 sm:-inset-x-6 sm:rounded-2xl"></span
                ><span class="relative z-10 text-brand-black">Chargebee</span></a
              >
            </h2>
            <p class="relative z-10 mt-2 text-sm text-brand-brown">
              Connect to Chargebee and you'll unlock boosted revenue, dynamic offers, customer timelines, and more.
            </p>
            <p
              class="relative z-10 mt-6 flex text-sm font-medium text-brand-blue transition group-hover:text-brand-green"
            >
              <svg width="20" height="20" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="16" cy="16" r="16" fill="#B4FFE0" />
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M9.14307 14.1426C9.14307 11.3812 11.3624 9.14258 14.1431 9.14258C16.9045 9.14258 19.1431 11.3619 19.1431 14.1426C19.1431 16.904 16.9237 19.1426 14.1431 19.1426C11.3816 19.1426 9.14307 16.9233 9.14307 14.1426Z"
                  fill="#28A671"
                  fill-opacity="0.8"
                />
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M13.1431 19.1426C13.1431 16.3812 15.3624 14.1426 18.1431 14.1426C20.9045 14.1426 23.1431 16.3619 23.1431 19.1426C23.1431 21.904 20.9237 24.1426 18.1431 24.1426C15.3816 24.1426 13.1431 21.9233 13.1431 19.1426Z"
                  fill="#063622"
                  fill-opacity="0.8"
                />
              </svg>

              <span class="ml-2">Explore Chargebee Integration</span>
            </p>
          </li>
        </ul>
      </div>
    </div>

    <div class="container text-center mt-28">
      <img src="/images/brand/squiggle.svg" class="inline mt-4 mb-12" alt="" />
    </div>

    <div class="container max-w-screen-xl mt-8 mb-16 lg:px-36">
      <div class="mt-16 sm:mt-20">
        <div class="mb-16 text-center">
          <h2 class="mt-5 text-3xl lg:text-5xl tracking-tight font-semibold">
            Our security measures exceed industry standards for data protection and security.
          </h2>
          <p class="mt-5 text-xl font-medium text-[#5F636F] leading-snug">
            We believe in not just meeting standards but exceeding them. In addition to our SOC-2 certification, we also
            ensure GDPR compliance, conduct regular penetration tests, and take proactive steps to avoid storing
            Personally Identifiable Information (PII) whenever possible.
          </p>
        </div>
        <ul class="grid md:grid-cols-3 gap-14 md:gap-5 justify-center mx-auto">
          <li class="grid justify-items-center">
            <img src="/images/security/badge-gdpr-compliant.png" class="w-28 md:w-32" alt="" />
            <p class="mt-5 text-2xl font-semibold">GDPR Compliant</p>
          </li>
          <li class="grid justify-items-center">
            <img src="/images/security/badge-soc2.png" alt="" class="w-28 md:w-32" />
            <p class="mt-5 text-2xl font-semibold">SOC 2 Type I</p>
          </li>
          <li class="grid justify-items-center">
            <img src="/images/security/badge-pen-tests.png" alt="" class="w-28 md:w-32" />
            <p class="mt-5 text-2xl font-semibold">Regular pen tests</p>
          </li>
        </ul>
      </div>
    </div>

    <section class="pb-16 pt-28">
      <call-to-action
        headline="Book a call with a security expert or reach out to our team."
        subtitle="We'll walk you through our security standards, protocols, and compliance. We can discuss your specific security concerns and help ensure Churnkey delivers for you on all fronts. Feel free to book a security review call or send an email to our team with questions."
      ></call-to-action>
    </section>
  </section>
</template>

<script>
import CallToAction from '@/components/UI/CallToAction.vue';

const meta = {
  title: `Retention automation that you can trust.`,
  description: `Churnkey helps SaaS & other high volume subscription companies retain more subscribers. With over Billions in subscription value under our protection, we focus on delivering this promise while maintaining the highest levels of security in the industry.`,
  image: 'https://churnkey.co/img/og-img-2024.jpg',
};

export default {
  name: 'Home',
  components: {
    CallToAction,
  },
  data() {
    return {
      email: '',
    };
  },
  methods: {},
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
