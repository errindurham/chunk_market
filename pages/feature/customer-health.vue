<template>
  <div>
    <div class="relative">
      <!-- Hero -->
      <section class="relative pt-10">
        <div class="mx-auto max-w-screen-2xl w-full pt-0 pb-0 lg:pb-8 text-center lg:text-left lg:flex">
          <div class="xl:w-1/2 lg:w-3/5 xl:pl-16 px-8 md:px-12 xl:pt-12">
            <h1 class="text-md font-semibold text-brand-red">
              <nuxt-img
                loading="lazy"
                placeholder
                class="w-5 align-middle mr-2 -mt-1 inline"
                src="/images/samples/features/cancel-flows/sub-brand.svg"
              />
              Customer Health Platform
            </h1>
            <h2 class="text-4xl md:text-5xl font-semibold text-brand-black my-5 leading-tight">
              How healthy is your subscription business?
            </h2>
            <h3 class="mt-4 pb-8 text-2xl font-medium text-brand-brown max-w-screen-lg mx-auto">
              Be more strategic with your team's time: know when to engage your best customers, predict at-risk revenue, and track trends in feedback. Done for you automatically.
            </h3>
            <div class="sm:flex sm:justify-center lg:justify-start">
              <div class="rounded-md shadow">
                <a
                  href="/pricing/"
                  class="cursor-pointer w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-semibold rounded-md text-white bg-brand-blue hover:bg-brand-blue-700 md:py-4 md:text-lg md:px-10"
                >
                  Get Started
                  <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" /> </span>
                </a>
              </div>
              <div class="mt-3 rounded-md shadow sm:mt-0 sm:ml-3 pointer">
                <a
                href="/schedule-a-demo/"
                  class="cursor-pointer w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-semibold rounded-md text-indigo-600 bg-white hover:bg-gray-50 md:py-4 md:text-lg md:px-10"
                >
                  Talk With Us
                  <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs"/></span>
                </a>
              </div>
            </div>
            <div>
              <div>
                <div class="text-brand-brown font-medium my-6 text-lg text-left inline-block mx-auto">
                  <div>
                    <span class="text-brand-green">
                      <font-awesome-icon :icon="['fas', 'check']" class="mr-2" />
                    </span>
                    Identify customers most prone to churning
                  </div>
                  <div class="mt-2">
                    <span class="text-brand-green">
                      <font-awesome-icon :icon="['fas', 'check']" class="mr-2" />
                    </span>
                    Target expansion revenue opportunities
                  </div>
                  <div class="mt-2">
                    <span class="text-brand-green">
                      <font-awesome-icon :icon="['fas', 'check']" class="mr-2" />
                    </span>
                    Deploy time, money &amp; resources more efficiently
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="pl-0 lg:pl-4 xl:w-1/2 lg:w-2/5 xl:px-0 xl:m-0 lg:relative">
            <nuxt-img
              class="hidden xl:inline xl:absolute xl:top-10 xl:w-[44rem] xl:right-2"
              src="/images/samples/features/customer-health/hero-xlarge.jpg"
              alt="Customer Health"
            />
            <nuxt-img
              loading="lazy"
              placeholder
              class="hidden xl:hidden lg:inline lg:absolute lg:w-[760px] lg:right-6 lg:top-4"
              src="/images/samples/features/customer-health/hero-large.jpg"
              alt="Customer Health"
            />
            <nuxt-img
              loading="lazy"
              placeholder
              class="inline-block lg:hidden w-full mx-auto px-20"
              src="/images/samples/features/customer-health/hero-xlarge.jpg"
              alt="Customer Health"
            />
          </div>
        </div>
      </section>
    </div>

    <!-- Testimonial -->
    <section class="">
      <Testimonial image="/images/people/charley-headshot.jpeg">
        I have been astounded by the customer service Churnkey has provided us...the team has built and delivered on every promise made and this will be a complete game changer for our business. 10/10 recommend.
        <template v-slot:author>
          Charley Burtwistle
        </template>
        <template v-slot:title>
          Senior Director of Core Subscription, Buildertrend
        </template>
      </Testimonial>
    </section>

    <!-- Problem -->
    <main class="lg:relative bg-[#FCF7F3] max-w-6xl mx-auto py-20 md:rounded-3xl lg:mt-12 mb-12 mt-16">

      <section>
        <div class="container max-w-screen-xl mb-10 lg:px-20">
          <nuxt-img placeholder class="mb-10 w-16 inline-block -mt-36" src="/images/samples/logo-badge.svg" alt="No Churn" />
          <h2 class="text-3xl md:text-4xl font-semibold text-brand-black mb-6">
            Your <span class="text-brand-green">customer-obsessed team's job</span> just got a whole lot easier.
          </h2>
          <p class="text-xl md:text-3xl font-medium text-brand-brown">
            Customers expect a lot. Can feel like they’re not being heard. And your team does their best to serve them, keep them happy. <span class="text-brand-black font-semibold">Only now, you have to do it with less: less time, money, and resources.</span>
          </p>
        </div>
      </section>

      <!-- Solution -->
      <section>
        <div class="container max-w-screen-xl mt-18 lg:px-20">
          <p class="text-xl md:text-3xl font-medium text-brand-brown">
            But what if you knew how much of your revenue was at risk? Had some way to experience the thoughts and feelings of your customers at scale? You’d be able to intercede before churn happened. Reexamine opportunities for expansion revenue. Make your subscription business healthier. <span class="text-brand-black font-semibold">Ready? Leave it to us.</span>
          </p>
        </div>
      </section>
    </main>

    <!-- Images Section -->
    <div class="my-24">
      <div class="-my-4 flex justify-center gap-5 overflow-hidden py-4 sm:gap-8">
        <!-- 
        <div class="relative aspect-[9/10] w-44 flex-none overflow-hidden rounded-xl bg-zinc-100 dark:bg-zinc-800 sm:w-72 sm:rounded-2xl rotate-2">
          <img class="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        </div>
        -->
        <div class="relative flex-none -rotate-2">
          <img 
          src="/images/samples/features/customer-health/showcase-trends.jpg"
          class="w-[440px]" 
          loading="lazy" 
          />        
        </div>
        <div class="relative flex-none rotate-2">
          <img 
          src="/images/samples/features/customer-health/showcase-risks.jpg"
          class="w-[440px]" 
          loading="lazy" 
          />
        </div>
        <div class="relative flex-none -rotate-2">
          <img 
          src="/images/samples/features/customer-health/showcase-mrr.jpg"
          class="w-[440px]" 
          loading="lazy" 
          />      
        </div>
        <!-- 
        <div class="relative aspect-[9/10] w-44 flex-none overflow-hidden rounded-xl bg-zinc-100 dark:bg-zinc-800 sm:w-72 sm:rounded-2xl -rotate-2">
          <img class="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        </div>
        -->
      </div>
    </div>


    <!--  Alternating TUI -->
    <template>
      <div class="relative bg-white pt-16 overflow-hidden">
        <div class="relative">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-16 lg:max-w-none lg:mx-0 lg:px-0">
              <div>
                <div class="uppercase tracking-widest text-sm font-semibold text-brand-purple">
                  Score Your Customer Base
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-semibold text-brand-black">
                    Visualize, understand, and act on the health of all your accounts
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    Low, medium, and high risk: every customer has a place in your world. It’s a new, powerful way to think about your accounts, and it’s a healthy way for your teams to decide where to spend their treasure.
                  </p>
                  <div class="mt-6">
                    <a
                      href="/pricing/"
                      class="inline-flex px-4 py-2 border border-transparent text-base font-semibold rounded-md shadow-sm text-white bg-brand-blue hover:bg-brand-blue-700"
                    >
                      Get Started
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div class="mt-12 sm:mt-16 lg:mt-0">
              <div class="pl-4 -mr-48 sm:pl-6 md:-mr-16 lg:px-0 lg:m-0 lg:relative lg:h-full">
                <nuxt-img
                  loading="lazy"
                  placeholder
                  class="w-full  lg:absolute lg:left-0 lg:h-full lg:w-auto lg:max-w-none"
                  src="/images/samples/features/customer-health/feature-1.jpg"
                  alt="Score Your Customer Base"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="mt-24">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-32 lg:max-w-none lg:mx-0 lg:px-0 lg:col-start-2">
              <div>
                <div class="uppercase tracking-widest text-sm font-semibold text-brand-purple">
                  Assess Your Revenue Risk
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-semibold text-brand-black">
                    Predict the amount of revenue you’re at risk of losing—or retaining—next month
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    With revenue risk scoring, you’ll truly understand how urgent your churn problem might be. On the other hand, you might be in a good spot, which means you’re free to invest in other initiatives. That’s the power of peering into the future.
                  </p>
                  <div class="mt-6">
                    <a
                      href="/pricing/"
                      class="inline-flex px-4 py-2 border border-transparent text-base font-semibold rounded-md shadow-sm text-white bg-brand-blue hover:bg-brand-blue:600"
                    >
                      Get Started
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div class="mt-12 sm:mt-16 lg:mt-0 lg:col-start-1">
              <div class="pr-4 -ml-48 sm:pr-6 md:-ml-16 lg:px-0 lg:m-0 lg:relative lg:h-full">
                <nuxt-img
                  loading="lazy"
                  placeholder
                  class="w-full lg:absolute lg:right-0 lg:h-full lg:w-auto lg:max-w-none"
                  src="/images/samples/features/customer-health/feature-2.jpg"
                  alt="Assess Your Revenue Risk"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="relative">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24 pt-16">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-16 lg:max-w-none lg:mx-0 lg:px-0">
              <div>
                <div class="uppercase tracking-widest text-sm font-semibold text-brand-purple">
                  Analyze Sentiment Trends
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-semibold text-brand-black">
                    Track how your customers are feeling about your product over time
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    What if you could know how your customer base felt, in general? Were they unhappy or reluctant or apologetic when they left? Have you done something to anger them en masse? Using qualitative feedback analysis from our Insights AI, you’ll know how your actions affect your customers over time. 
                  </p>
                  <div class="mt-6">
                    <a
                      href="/pricing/"
                      class="inline-flex px-4 py-2 border border-transparent text-base font-semibold rounded-md shadow-sm text-white bg-brand-blue hover:bg-brand-blue-700"
                    >
                      Get Started
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div class="mt-12 sm:mt-16 lg:mt-0">
              <div class="pl-4 -mr-48 sm:pl-6 md:-mr-16 lg:px-0 lg:m-0 lg:relative lg:h-full">
                <nuxt-img
                  loading="lazy"
                  placeholder
                  class="w-full lg:absolute lg:left-0 lg:h-full lg:w-auto lg:max-w-none"
                  src="/images/samples/features/customer-health/feature-3.jpg"
                  alt="Deepen Customer Trust"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="mt-24">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-32 lg:max-w-none lg:mx-0 lg:px-0 lg:col-start-2">
              <div>
                <div class="uppercase tracking-widest text-sm font-semibold text-brand-purple">
                  Enrich Your Customer Stories
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-semibold text-brand-black">
                    Understand how a customer’s account health shifted over time next to key stats
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    See how a customer’s Health Score ranks now compared to the past, alongside LTV, account age, revenue operations timelines, and more. It’s a complete out-of-the-box customer snapshot without any work from your team.
                  </p>
                  <div class="mt-6">
                    <a
                      href="/pricing/"
                      class="inline-flex px-4 py-2 border border-transparent text-base font-semibold rounded-md shadow-sm text-white bg-brand-blue hover:bg-brand-blue:600"
                    >
                      Get Started
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div class="mt-12 sm:mt-16 lg:mt-0 lg:col-start-1">
              <div class="pr-4 -ml-48 sm:pr-6 md:-ml-16 lg:px-0 lg:m-0 lg:relative lg:h-full">
                <nuxt-img
                  loading="lazy"
                  placeholder
                  class="w-full lg:absolute lg:right-0 lg:h-full lg:w-auto lg:max-w-none"
                  src="/images/samples/features/customer-health/feature-4.jpg"
                  alt="Enriched Customer Profiles"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="relative">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24 pt-16">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-16 lg:max-w-none lg:mx-0 lg:px-0">
              <div>
                <div class="uppercase tracking-widest text-sm font-semibold text-brand-purple">
                  Dynamically Rank Your Accounts
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-semibold text-brand-black">
                    Help your front-line teams prioritize which accounts to engage
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    Customer success platforms have become a game of “whack-a-mole” without the fun or personality. We’re simplifying the job of frontline teams by automatically sorting accounts into Low, Medium, and High Risk customer lists. 
                  </p>
                  <div class="mt-6">
                    <a
                      href="/pricing/"
                      class="inline-flex px-4 py-2 border border-transparent text-base font-semibold rounded-md shadow-sm text-white bg-brand-blue hover:bg-brand-blue-700"
                    >
                      Get Started
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div class="mt-12 sm:mt-16 lg:mt-0">
              <div class="pl-4 -mr-48 sm:pl-6 md:-mr-16 lg:px-0 lg:m-0 lg:relative lg:h-full">
                <nuxt-img
                  loading="lazy"
                  placeholder
                  class="w-full lg:absolute lg:left-0 lg:h-full lg:w-auto lg:max-w-none"
                  src="/images/samples/features/failed-payments/exclusion-lists.svg"
                  alt="Improvements Made For You Over Time"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="mt-24">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-32 lg:max-w-none lg:mx-0 lg:px-0 lg:col-start-2">
              <div>
                <div class="uppercase tracking-widest text-sm font-semibold text-brand-purple">
                  Unlock New Segmentation
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-semibold text-brand-black">
                    Rethink how you personalize your customer-facing retention ops
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    Cancel Flows, Failed Payment Recovery, Reactivation Campaigns, Customer Profiles, and Insights AI. Now, you can enhance your personalization capabilities across every Churnkey product&mdash; all while simplifying segmentation. Customer Health scores are now integrated everywhere within the Churnkey platform.
                  </p>
                  <div class="mt-6">
                    <a
                      href="/pricing/"
                      class="inline-flex px-4 py-2 border border-transparent text-base font-semibold rounded-md shadow-sm text-white bg-brand-blue hover:bg-brand-blue:600"
                    >
                      Get Started
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div class="mt-12 sm:mt-16 lg:mt-0 lg:col-start-1">
              <div class="pr-4 -ml-48 sm:pr-6 md:-ml-16 lg:px-0 lg:m-0 lg:relative lg:h-full">
                <nuxt-img
                  loading="lazy"
                  placeholder
                  class="w-full lg:absolute lg:right-0 lg:h-full lg:w-auto lg:max-w-none"
                  src="/images/samples/features/customer-health/feature-6.svg"
                  alt="Personalize Customer-Facing Retention Ops"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="relative">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24 pt-16">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-16 lg:max-w-none lg:mx-0 lg:px-0">
              <div>
                <div class="uppercase tracking-widest text-sm font-semibold text-brand-purple">
                  Your Bespoke ML Model 
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-semibold text-brand-black">
                    Just connect your billing data, and we’ll take it from there
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    Every business has their own unique customer base. All you need to do is connect your payment processor, then we’ll train a bespoke ML model on your data. 
                  </p>
                  <dl class="mt-6 max-w-xl space-y-8 text-base leading-7 text-brand-brown lg:max-w-none">
                    <div class="relative pl-9">
                      <dt class="inline font-semibold text-brand-black">
                        <img class="absolute left-1 top-1 h-5 w-5" src="/images/brand/nav-segments.svg" />
                        Connect once, get your own ML model &mdash;
                      </dt>
                      {{ ' ' }}
                      <dd class="inline">it doesn't take any effort on your part beyond connecting your payment processor.  It's the best deal in the business. No flatfiles, no messy data imports. We know billing data. We know subscriptions. You get the benefit.</dd>
                    </div>
                  </dl>
                  <dl class="mt-6 max-w-xl space-y-8 text-base leading-7 text-brand-brown lg:max-w-none">
                    <div class="relative pl-9">
                      <dt class="inline font-semibold text-brand-black">
                        <img class="absolute left-1 top-1 h-5 w-5" src="/images/brand/nav-integrations.svg" />
                        Pipe in key value metrics &mdash;
                      </dt>
                      {{ ' ' }}
                      <dd class="inline">some of our best customers track their key value metrics and send them along to Churnkey. With your custom attributes, our bespoke customer health model just gets better. </dd>
                    </div>
                  </dl>
                  <dl class="mt-6 max-w-xl space-y-8 text-base leading-7 text-brand-brown lg:max-w-none">
                    <div class="relative pl-9">
                      <dt class="inline font-semibold text-brand-black">
                        <img class="absolute left-1 top-1 h-5 w-5" src="/images/brand/nav-recordings.svg" />
                        Unlock event tracking you'll like &mdash;
                      </dt>
                      {{ ' ' }}
                      <dd class="inline">without the bloat. We’ll stitch together your event data with your customer subscription data. You get a comprehensive view of your customers.</dd>
                    </div>
                  </dl>
                  <div class="mt-6">
                    <a
                      href="/pricing/"
                      class="inline-flex px-4 py-2 border border-transparent text-base font-semibold rounded-md shadow-sm text-white bg-brand-blue hover:bg-brand-blue-700"
                    >
                      Get Started
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div class="mt-12 sm:mt-16 lg:mt-0">
              <div class="pl-4 -mr-48 sm:pl-6 md:-mr-16 lg:px-0 lg:m-0 lg:relative lg:h-full">
                <nuxt-img
                  loading="lazy"
                  placeholder
                  class="w-full lg:absolute lg:left-0 lg:h-full lg:w-auto lg:max-w-none"
                  src="/images/samples/features/customer-health/feature-7.svg"
                  alt="Improvements Made For You Over Time"
                />
              </div>
            </div>
          </div>
        </div>
        <!-- 
        <div class="mt-24">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-32 lg:max-w-none lg:mx-0 lg:px-0 lg:col-start-2">
              <div>
                <div class="uppercase tracking-widest text-sm font-semibold text-brand-purple">
                  Bring Your Value Metrics
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-semibold text-brand-black">
                    Pipe in custom attributes with ease to enrich your predictive model
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    Some of our best customers track their key value metrics relentlessly and send them along to Churnkey. Why should this be any different for your business? With your custom attributes, our bespoke customer health model just gets better. 
                  </p>
                  <div class="mt-6">
                    <a
                      href="/pricing/"
                      class="inline-flex px-4 py-2 border border-transparent text-base font-semibold rounded-md shadow-sm text-white bg-brand-blue hover:bg-brand-blue:600"
                    >
                      Get Started
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div class="mt-12 sm:mt-16 lg:mt-0 lg:col-start-1">
              <div class="pr-4 -ml-48 sm:pr-6 md:-ml-16 lg:px-0 lg:m-0 lg:relative lg:h-full">
                <nuxt-img
                  loading="lazy"
                  placeholder
                  class="w-full lg:absolute lg:right-0 lg:h-full lg:w-auto lg:max-w-none"
                  src="/images/samples/features/failed-payments/exclusion-lists.svg"
                  alt="Churnkey Payment Recovery Exclusion Lists"
                />
              </div>
            </div>
          </div>
        </div>
      -->
      </div>
    </template>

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

    <!-- Feature Matrix-->

    <FeatureGrid />

    <!-- End Feature Matrix -->


    <div class="container max-w-screen-xl mt-24 mb-16 lg:px-36 text-center">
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
import FeatureGrid from '@/components/UI/FeatureGrid.vue';

const meta = {
  title: `Automated Customer Health Platform | Churnkey`,
  description: 'Focus on building your business. We help you build a healthier subscription business.',
  image: 'https://churnkey.co/img/og-img-2024.jpg',
};

export default {
  name: 'ExampleProduct',
  components: {
    CallToAction,
    Features,
    Testimonial,
    FeatureGrid,
  },
  data() {
    return {
      activeFaq: [],
      showMoreFeatures: false,
    };
  },
  methods: {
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
