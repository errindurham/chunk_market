<template>
  <div>
    <main class="lg:relative bg-[#FCF7F3] max-w-7xl mx-auto xl:rounded-3xl lg:mt-12">
      <div class="mx-auto max-w-7xl w-full pt-12 pb-12 text-center lg:py-24 lg:text-left">
        <div class="px-8 lg:px-14 lg:w-3/5">
          <div class="mb-10 hidden">
            <a href="https://churnkey.co/blog/launch-sms-payment-recovery/" class="space-x-4 space-y-4">
              <span class="rounded bg-white px-2.5 py-1 text-sm font-semibold text-brand-brown">New</span>
              <span class="inline-block items-center text-sm font-semibold text-brand-blue space-x-1">
                <span>
                  SMS Payment Recovery now available
                  <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs"/></span>
                </span>
              </span>
            </a>
          </div>
          <h1 class="text-3xl md:text-5xl font-semibold text-brand-black my-5 leading-normal break-words">
              You're paying for churn whether
              <div class="relative inline-block">
                <span class="relative z-10 p-2"> you like it or not</span>.
                <span class="absolute top-1 bottom-0 -inset-x-1 bg-[#3FA4DB]/20 -rotate-1 z-0 rounded-md"></span>
              </div>
            </h1>
          <p class="mt-12 max-w-md mx-auto text-xl lg:text-2xl text-brand-brown md:mt-5 md:max-w-4xl leading-relaxed">
            So why not do something about it? <span class="font-semibold text-brand-black">With the Churnkey platform, you'll supercharge all aspects of customer retention</span> and optimize
            your company’s growth.
          </p>
          <div class="mt-10 sm:flex sm:justify-center lg:justify-start">
            <div class="rounded-md shadow">
              <a
                href="/pricing/"
                class="cursor-pointer w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-semibold rounded-md text-white bg-brand-blue hover:bg-brand-blue-700 md:py-4 md:text-lg md:px-10"
              >
                Improve Retention Now
                <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" /> </span>
              </a>
            </div>
            <div class="mt-3 rounded-md shadow sm:mt-0 sm:ml-3">
              <a
              href="/schedule-a-demo/"
                class="w-full cursor-pointer flex items-center justify-center px-8 py-3 border border-transparent text-base font-semibold rounded-md text-brand-blue bg-white hover:bg-gray-50 md:py-4 md:text-lg md:px-10"
              >
                Talk With Us
                <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs"/></span>
              </a>
            </div>
          </div>
        </div>
      </div>
      <div
        class="relative w-full lg:absolute lg:inset-y-0 lg:right-0 lg:w-2/5 lg:h-full bg-cover bg-center bg-color-[#FCF7F3] bg-[url('~/assets/images/samples/new-index-hero-bg.png')] border-l-2 border-brand-sand md:grid content-center px-10 pb-10 rounded-tr-3xl rounded-br-3xl hidden "
      >
        <div class="space-y-8">
          <dl class="">
            <div class="relative">
              <h2 class="text-brand-black font-semibold text-2xl mb-8">Our typical customer...</h2>
              <dt class="align-middle">
                <div
                  class="absolute flex items-center justify-center h-10 w-10 rounded-full bg-brand-green text-white "
                >
                  <img class="text-white h-1/3" src="~/static/images/samples/index/triangle-dn.png" alt="" />
                </div>
                <p class="ml-14 text-lg leading-6 font-medium text-brand-brown pt-2">
                  Lowers cancellations up to 54%
                </p>
              </dt>
            </div>
          </dl>
          <dl class="">
            <div class="relative">
              <dt>
                <div
                  class="absolute flex items-center justify-center h-10 w-10 rounded-full bg-brand-yellow text-white"
                >
                  <img class="text-white h-1/3" src="~/static/images/samples/index/triangle-up.png" alt="" />
                </div>
                <p class="ml-14 text-md md:text-lg leading-6 font-medium text-brand-brown pt-2">
                  Recovers up to 89% of failed payments
                </p>
              </dt>
            </div>
          </dl>
          <dl class="">
            <div class="relative">
              <dt>
                <div
                  class="absolute flex items-center justify-center h-10 w-10 rounded-full bg-brand-purple text-white"
                >
                  <img class="text-white h-1/3" src="~/static/images/samples/index/triangle-up.png" alt="" />
                </div>
                <p class="ml-14 text-md md:text-lg leading-6 font-medium text-brand-brown pt-2">
                  Reactivates up to 34% of subscriptions
                </p>
              </dt>
            </div>
          </dl>
          <dl class="">
            <div class="relative">
              <dt>
                <div class="absolute flex items-center justify-center h-10 w-10 rounded-full bg-brand-blue text-white">
                  <img class="text-white h-1/3" src="~/static/images/samples/index/triangle-up.png" alt="" />
                </div>
                <p class="ml-14 text-md md:text-lg leading-6 font-medium text-brand-brown pt-2">
                  Increases customer LTV by 28%
                </p>
              </dt>
            </div>
          </dl>
          <dl class="m">
            <div class="relative">
              <dt>
                <div class="absolute flex items-center justify-center h-10 w-10 rounded-full  bg-brand-red text-white">
                  <img class="text-white h-1/3" src="~/static/images/samples/index/triangle-up.png" alt="" />
                </div>
                <p class="ml-14 text-md md:text-lg leading-6 font-medium text-brand-brown pt-2">Boosts MRR by 14%</p>
              </dt>
            </div>
          </dl>
          <dl class="m">
            <div class="relative">
              <dt>
                <div class="absolute flex items-center justify-center h-10 w-10 rounded-full  bg-brand-black text-white">
                  <img class="text-white h-1/3" src="~/static/images/samples/index/triangle-up.png" alt="" />
                </div>
                <p class="ml-14 text-md md:text-lg leading-6 font-medium text-brand-brown pt-2">Ups expansion revenue by 9%</p>
              </dt>
            </div>
          </dl>
        </div>
      </div>
    </main>

    <!-- Logocloud -->
    <div class="container max-w-screen-xl text-center mt-20">
      <p class="text-lg text-brand-black font-semibold uppercase tracking-widest">
        Handling retention for these <span class="text-brand-green">customer-obsessed teams</span>...
      </p>
    </div>

    <div class="w-full overflow-hidden">
      <div class="companies__scroll flex w-screen items-center mt-12">
        <nuxt-img placeholder class="h-5" src="/images/logocloud/explodingtopics.svg" alt="Exploding Topics" />
        <nuxt-img placeholder class="h-7" src="/images/logocloud/jasper.svg" alt="Jasper" />
        <nuxt-img placeholder class="h-7" src="/images/logocloud/wellsaid.svg" alt="Wellsaid Labs" />
        <nuxt-img placeholder class="h-7" src="/images/logocloud/buildertrend.svg" alt="Buildertrend" />
        <nuxt-img placeholder class="h-6" src="/images/logocloud/veed.svg" alt="VEED.io" />
        <nuxt-img placeholder class="h-8" src="/images/logocloud/sudowrite-logo.svg" alt="Sudowrite" />
        <nuxt-img placeholder class="h-8" src="/images/logocloud/copy.ai.svg" alt="Copy.ai" />
        <nuxt-img placeholder class="h-8" src="/images/logocloud/jenni.svg" alt="Jenni.ai" />
        <nuxt-img placeholder class="h-7" src="/images/logocloud/cometly.svg" alt="Cometly" />
        <nuxt-img placeholder class="h-8" src="/images/logocloud/savvycal.svg" alt="SavvyCal" />
        <nuxt-img placeholder class="h-9" src="/images/logocloud/castos.svg" alt="Castos" />
        <nuxt-img placeholder class="h-8" src="/images/logocloud/faredrop.svg" alt="Faredrop" />
        <nuxt-img placeholder class="h-6" src="/images/logocloud/hostifi.png" alt="HostiFi" />
        <nuxt-img placeholder class="h-8" src="/images/logocloud/tweet-hunter.svg" alt="Tweet Hunter" />
        <nuxt-img placeholder class="h-8" src="/images/logocloud/hypefury.png" alt="Hypefury" />
        <nuxt-img placeholder class="h-5" src="/images/logocloud/explodingtopics.svg" alt="Exploding Topics" />
        <nuxt-img placeholder class="h-7" src="/images/logocloud/jasper.svg" alt="Jasper" />
        <nuxt-img placeholder class="h-7" src="/images/logocloud/wellsaid.svg" alt="Wellsaid Labs" />
        <nuxt-img placeholder class="h-7" src="/images/logocloud/buildertrend.svg" alt="Buildertrend" />
        <nuxt-img placeholder class="h-6" src="/images/logocloud/veed.svg" alt="VEED.io" />
        <nuxt-img placeholder class="h-8" src="/images/logocloud/sudowrite-logo.svg" alt="Sudowrite" />
        <nuxt-img placeholder class="h-8" src="/images/logocloud/copy.ai.svg" alt="Copy.ai" />
        <nuxt-img placeholder class="h-8" src="/images/logocloud/jenni.svg" alt="Jenni.ai" />
        <nuxt-img placeholder class="h-7" src="/images/logocloud/cometly.svg" alt="Cometly" />
        <nuxt-img placeholder class="h-8" src="/images/logocloud/savvycal.svg" alt="SavvyCal" />
        <nuxt-img placeholder class="h-9" src="/images/logocloud/castos.svg" alt="Castos" />
        <nuxt-img placeholder class="h-8" src="/images/logocloud/faredrop.svg" alt="Faredrop" />
        <nuxt-img placeholder class="h-6" src="/images/logocloud/hostifi.png" alt="HostiFi" />
        <nuxt-img placeholder class="h-8" src="/images/logocloud/tweet-hunter.svg" alt="Tweet Hunter" />
        <nuxt-img placeholder class="h-8" src="/images/logocloud/hypefury.png" alt="Hypefury" />
      </div>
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
    <main class="lg:relative bg-[#FCF7F3] max-w-6xl mx-auto py-20 md:rounded-3xl lg:mt-12 mb-20">
      <section>
        <div class="container max-w-screen-xl mb-10 lg:px-20">
          <nuxt-img placeholder class="mb-10 w-16 inline-block -mt-36" src="/images/samples/logo-badge.svg" alt="No Churn" />
          <h2 class="text-3xl md:text-4xl font-semibold text-brand-black mb-6">
            We’re everything your <span class="text-brand-green">customer-obsessed team</span> needs to improve retention,
            automatically.
          </h2>
          <p class="text-xl md:text-3xl font-medium text-brand-brown">
            You know churn is a problem&mdash;especially in <i>this</i> economy&mdash;but where do you even start?
            <span class="font-semibold text-brand-black">Juggling product releases and growth is hard enough.</span> And then there’s
            retention, which requires so many different disciplines to improve, it’s left as a nebulous priority with
            <span class="font-semibold text-brand-black">no clear owner</span>.
          </p>
        </div>
      </section>

      <!-- Solution -->
      <section>
        <div class="container max-w-screen-xl mt-18 lg:px-20">
          <nuxt-img placeholder class="mb-10" src="/images/samples/index/mrr-hero.png" alt="Your MRR on Churnkey" />
          <p class="text-xl md:text-3xl font-medium text-brand-brown">
            What if improving retention was handled for you? With the right churn management software,
            <span class="font-semibold text-brand-black">
              you’d boost your company’s profitability, keep customers around longer, and demystify the reasons why
              people leave your product</span
            >. So if you want to run a healthier subscription business, let’s begin. <span class="font-semibold text-brand-black">We're already protecting over two billion dollars in ARR</span>.
          </p>
        </div>
      </section>
  </main>

    <!-- Industries -->
    <div class="bg-white pb-10">
      <div class="mx-auto max-w-7xl px-6 lg:px-8">
        <div class="mx-auto max-w-2xl text-center">
          <h2 class="text-3xl font-semibold text-brand-black sm:text-4xl">What's your use case?</h2>
        </div>
        <div class="mx-auto mt-10 grid max-w-2xl auto-rows-fr grid-cols-1 gap-8 lg:mx-0 lg:max-w-none lg:grid-cols-3">
            <article v-for="post in posts" :key="post.id" :class="['relative isolate flex flex-col justify-end overflow-hidden rounded-2xl px-8 pt-30 hover:-rotate-2 hover:scale-105 cursor-pointer transition-all', post.bgColorClass]">
              <img :src="post.imageUrl" alt="" class="absolute inset-0 -z-10 h-120 w-120 object-cover" />
              <div class="flex gap-y-8">
                <img :src="post.author.imageUrl" alt="" class="w-full mt-12" />
                {{ post.author.name }}
              </div>  
            <h3 class="mt-6 mb-12 text-3xl font-semibold leading-6">
              <a :href="post.href" class="text-white">
                <span class="absolute inset-0" />
                {{ post.title }}
              </a>
              </h3>
            </article>
          </div>
      </div>
    </div>

    <logo-divider></logo-divider>

      <!--  Alternating TUI -->
      <template>
        <div class="relative bg-white pb-16 overflow-hidden">
          <div class="relative">
            <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
              <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-16 lg:max-w-none lg:mx-0 lg:px-0 mt-16">
                <div>
                  <p class="text-md font-semibold text-brand-red">
                    <nuxt-img
                      loading="lazy"
                      placeholder
                      class="w-5 align-middle mr-2 -mt-1 inline"
                      src="/images/samples/features/cancel-flows/sub-brand.svg"
                    />
                    Reduce Voluntary Churn
                  </p>
                  <div class="mt-2">
                    <h2 class="text-4xl font-semibold text-brand-black">
                      Personalized cancellation flows that make your business healthier.
                    </h2>
                    <p class="mt-4 text-xl text-brand-brown">
                      Get the best cancel flow in the business and reduce cancellations up to 51%. Because your cancel
                      button is a blunt instrument just waiting to become a growth lever. Make customers happier, drive
                      more revenue, spend more time doing what you do best.
                    </p>
                    <div class="mt-6">
                      <a
                        href="/feature/cancel-flows"
                        class="inline-flex px-6 py-4 border border-transparent text-base font-semibold rounded-md shadow-sm text-white bg-brand-blue hover:bg-brand-blue-700"
                      >
                        Explore Cancel Flows
                        <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs"/></span>
                      </a>
                    </div>
                    <div class="mt-8 border-t border-brand-sand pt-6">
                      <blockquote>
                        <div>
                          <p class="text-base text-brand-brown">
                            &ldquo;Churnkey keeps our customers around longer and takes care of those difficult
                            situations that could make them unhappy. They make it easy to improve retention across the
                            board. &rdquo;
                          </p>
                        </div>
                        <footer class="mt-3">
                          <div class="flex items-center space-x-3">
                            <div class="flex-shrink-0">
                              <img
                                class="h-10 w-10 rounded-full"
                                src="~/static/images/people/brian-headshot.png"
                                alt=""
                              />
                            </div>
                            <div class="text-base font-medium text-brand-black">
                              Brian Dean, CEO of Exploding Topics
                            </div>
                          </div>
                        </footer>
                      </blockquote>
                    </div>
                  </div>
                </div>
              </div>
              <div class="mt-12 sm:mt-16 lg:mt-0">
                <div class="pl-4 -mr-48 sm:pl-6 md:-mr-16 lg:px-0 lg:m-0 lg:relative lg:h-full">
                  <img
                    class="w-full  lg:absolute lg:left-0 lg:h-full lg:w-auto lg:max-w-none"
                    src="~/static/images/samples/index/cancel-flows-v2.jpg"
                    alt="Personalized Cancel Flows"
                  />
                </div>
              </div>
            </div>
          </div>
          <div class="relative">
            <div
              class="lg:mt-20 lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24"
            >
              <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-16 lg:max-w-none lg:mx-0 lg:px-0 mt-16">
                <div>
                  <p class="text-md font-semibold text-brand-red">
                    <nuxt-img
                      loading="lazy"
                      placeholder
                      class="w-5 align-middle mr-2 -mt-1 inline"
                      src="/images/samples/features/cancel-flows/sub-brand.svg"
                    />
                    Recover Failed Payments
                  </p>
                  <div class="mt-2">
                    <h2 class="text-4xl font-semibold text-brand-black">
                      The most advanced, customer-centric payment recovery.
                    </h2>
                    <p class="mt-4 text-xl text-brand-brown">
                      Losing customers to failed payments is antiquated. Come to think of it, so is all of the major
                      dunning software. That’s why we offer features like <a href="https://churnkey.co/blog/launch-segmented-payment-recovery-and-trended-cancel-reasons/">segmented campaigns</a>, <a href="https://churnkey.co/blog/launch-win-back-quiet-cancellers-with-dunning-offers/">dunning offers</a>, and payment retries that are shockingly precise.
                    </p>
                    <div class="mt-6">
                      <a
                        href="/feature/dunning"
                        class="inline-flex px-6 py-4 border border-transparent text-base font-semibold rounded-md shadow-sm text-white bg-brand-blue hover:bg-brand-blue-700"
                      >
                        Explore Payment Recovery
                        <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs"/></span>
                      </a>
                    </div>
                    <div class="mt-8 border-t border-brand-sand pt-6">
                      <blockquote>
                        <div>
                          <p class="text-base text-brand-brown">
                            &ldquo;No founder wants to think about failed payments or has the time to deal with them.
                            Churnkey stepped up and did it for us — setting us up quickly and optimizing everything — so
                            we could focus on what we love to do: ship fast and grow faster.&rdquo;
                          </p>
                        </div>
                        <footer class="mt-3">
                          <div class="flex items-center space-x-3">
                            <div class="flex-shrink-0">
                              <img
                                class="h-10 w-10 rounded-full"
                                src="~/static/images/people/grant-headshot.png"
                                alt=""
                              />
                            </div>
                            <div class="text-base font-medium text-brand-black">
                              Grant Cooper, Co-founder of Cometly
                            </div>
                          </div>
                        </footer>
                      </blockquote>
                    </div>
                  </div>
                </div>
              </div>
              <div class="mt-12 sm:mt-16 lg:mt-0">
                <div class="pl-4 -mr-48 sm:pl-6 md:-mr-16 lg:px-0 lg:m-0 lg:relative lg:h-full">
                  <img
                    class="w-full  lg:absolute lg:left-0 lg:h-full lg:w-auto lg:max-w-none"
                    src="~/static/images/samples/index/dunning-v2.jpg"
                    alt="Failed Payment Recoveries"
                  />
                </div>
              </div>
            </div>
          </div>
          <div class="relative">
            <div
              class="lg:mt-20 lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24"
            >
              <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-16 lg:max-w-none lg:mx-0 lg:px-0 mt-16">
                <div>
                  <p class="text-md font-semibold text-brand-red">
                    <nuxt-img
                      loading="lazy"
                      placeholder
                      class="w-5 align-middle mr-2 -mt-1 inline"
                      src="/images/samples/features/cancel-flows/sub-brand.svg"
                    />
                     Reactivations &amp; Winback Campaigns
                  </p>
                  <div class="mt-2">
                    <h2 class="text-4xl font-semibold text-brand-black">
                      Win back up to 34% of former customers. 
                    </h2>
                    <p class="mt-4 text-xl text-brand-brown">
                      Stop leaving revenue on the table with Churnkey's timed, personalized, and segmented Reactivation campaigns. Leverage our one-click flows to maximize revenue potential.
                    </p>
                    <div class="mt-6">
                      <a
                        href="/feature/reactivations"
                        class="inline-flex px-6 py-4 border border-transparent text-base font-semibold rounded-md shadow-sm text-white bg-brand-blue hover:bg-brand-blue-700"
                      >
                        Explore Reactivations
                        <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs"/></span>
                      </a>
                    </div>
                    <div class="mt-8 border-t border-brand-sand pt-6">
                      <blockquote>
                        <div>
                          <p class="text-base text-brand-brown">
                            &ldquo;Our products serve a ferocious crowd of creators who demand the best tools and
                            cutting-edge technology. With Churnkey’s cancel flows and payment recoveries, we improved
                            them greatly thanks to feedback received through the platform.&rdquo;
                          </p>
                        </div>
                        <footer class="mt-3">
                          <div class="flex items-center space-x-3">
                            <div class="flex-shrink-0">
                              <img
                                class="h-10 w-10 rounded-full"
                                src="~/static/images/people/tibo-headshot.jpg"
                                alt=""
                              />
                            </div>
                            <div class="text-base font-medium text-brand-black">
                              Tibo Louis-Lucas, CEO of Tweet Hunter
                            </div>
                          </div>
                        </footer>
                      </blockquote>
                    </div>
                  </div>
                </div>
              </div>
              <div class="mt-12 sm:mt-16 lg:mt-0">
                <div class="pl-4 -mr-48 sm:pl-6 md:-mr-16 lg:px-0 lg:m-0 lg:relative lg:h-full">
                  <img
                    class="w-full  lg:absolute lg:left-0 lg:h-full lg:w-auto lg:max-w-none"
                    src="~/static/images/samples/index/managed.svg"
                    alt="Failed Payment Recoveries"
                  />
                </div>
              </div>
            </div>
          </div>
          <div class="relative">
            <div
              class="lg:mt-20 lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24"
            >
              <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-16 lg:max-w-none lg:mx-0 lg:px-0 mt-16">
                <div>
                  <p class="text-md font-semibold text-brand-red">
                    <nuxt-img
                      loading="lazy"
                      placeholder
                      class="w-5 align-middle mr-2 -mt-1 inline"
                      src="/images/samples/features/cancel-flows/sub-brand.svg"
                    />
                     Customer Health 
                  </p>
                  <div class="mt-2">
                    <h2 class="text-4xl font-semibold text-brand-black">
                      Understand the overall health of your subscription business.  
                    </h2>
                    <p class="mt-4 text-xl text-brand-brown">
                      Be more strategic with your team's time: know when to engage your best customers, predict at-risk revenue, and track trends in feedback. Done for you automatically.
                    </p>
                    <div class="mt-6">
                      <a
                        href="/feature/customer-health"
                        class="inline-flex px-6 py-4 border border-transparent text-base font-semibold rounded-md shadow-sm text-white bg-brand-blue hover:bg-brand-blue-700"
                      >
                        Explore Customer Health
                        <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs"/></span>
                      </a>
                    </div>
                    <div class="mt-8 border-t border-brand-sand pt-6">
                      <blockquote>
                        <div>
                          <p class="text-base text-brand-brown">
                            &ldquo;Churnkey has been a game changer for our business. We went from 33% churn before Churnkey and reduced it to 26% in just eight weeks...I recommend Churnkey every chance I get!&rdquo;
                          </p>
                        </div>
                        <footer class="mt-3">
                          <div class="flex items-center space-x-3">
                            <div class="flex-shrink-0">
                              <img
                                class="h-10 w-10 rounded-full"
                                src="/images/people/originality-headshot.jpg"
                                alt=""
                              />
                            </div>
                            <div class="text-base font-medium text-brand-black">
                              Brady Cargle, Originality.ai
                            </div>
                          </div>
                        </footer>
                      </blockquote>
                    </div>
                  </div>
                </div>
              </div>
              <div class="mt-12 sm:mt-16 lg:mt-0">
                <div class="pl-4 -mr-48 sm:pl-6 md:-mr-16 lg:px-0 lg:m-0 lg:relative lg:h-full">
                  <img
                    class="w-full  lg:absolute lg:left-0 lg:h-full lg:w-auto lg:max-w-none"
                    src="/images/samples/features/customer-health/hero-xlarge.jpg"
                    alt="Failed Payment Recoveries"
                  />
                </div>
              </div>
            </div>
          </div>
          <div class="relative">
            <div
              class="lg:mt-20 lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24"
            >
              <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-16 lg:max-w-none lg:mx-0 lg:px-0 mt-16">
                <div>
                  <p class="text-md font-semibold text-brand-red">
                    <nuxt-img
                      loading="lazy"
                      placeholder
                      class="w-5 align-middle mr-2 -mt-1 inline"
                      src="/images/samples/features/cancel-flows/sub-brand.svg"
                    />
                    Analyze Feedback At Scale
                  </p>
                  <div class="mt-2">
                    <h2 class="text-4xl font-semibold text-brand-black">
                      Supercharge customer-driven product development with all your feedback.
                    </h2>
                    <p class="mt-4 text-xl text-brand-brown">
                      You know the only way to improve your business is to listen to customers, but it’s really hard to do it at scale. Then there are customer interviews, which everyone dreads. But with our AI engine, you can analyze customer feedback and categorize it automatically so it's easy to take action.
                    </p>
                    <div class="mt-6">
                      <a
                        href="/feature/customer-insights-ai"
                        class="inline-flex px-6 py-4 border border-transparent text-base font-semibold rounded-md shadow-sm text-white bg-brand-blue hover:bg-brand-blue-700"
                      >
                        Explore Insights AI
                        <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs"/></span>
                      </a>
                    </div>
                    <div class="mt-8 border-t border-brand-sand pt-6">
                      <blockquote>
                        <div>
                          <p class="text-base text-brand-brown">
                            &ldquo;Churnkey pays for itself instantly. Very clever product.&rdquo;
                          </p>
                        </div>
                        <footer class="mt-3">
                          <div class="flex items-center space-x-3">
                            <div class="flex-shrink-0">
                              <img
                                class="h-10 w-10 rounded-full"
                                src="~/static/images/people/paperbell-headshot.jpg"
                                alt=""
                              />
                            </div>
                            <div class="text-base font-medium text-brand-black">Laura Roeder, CEO of Paperbell</div>
                          </div>
                        </footer>
                      </blockquote>
                    </div>
                  </div>
                </div>
              </div>
              <div class="mt-12 sm:mt-16 lg:mt-0">
                <div class="pl-4 -mr-48 sm:pl-6 md:-mr-16 lg:px-0 lg:m-0 lg:relative lg:h-full">
                  <img
                    class="w-full  lg:absolute lg:left-0 lg:h-full lg:w-auto lg:max-w-none"
                    src="~/static/images/samples/index/insights-ai.png"
                    alt="Insights AI"
                  />
                </div>
              </div>
            </div>
          </div>
          <div class="relative">
            <div
              class="lg:mt-20 lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24"
            >
              <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-16 lg:max-w-none lg:mx-0 lg:px-0 mt-16">
                <div>
                  <p class="text-md font-semibold text-brand-red">
                    <nuxt-img
                      loading="lazy"
                      placeholder
                      class="w-5 align-middle mr-2 -mt-1 inline"
                      src="/images/samples/features/cancel-flows/sub-brand.svg"
                    />
                    Clear, Compelling Metrics
                  </p>
                  <div class="mt-2">
                    <h2 class="text-4xl font-semibold text-brand-black">
                      Make sense of your data without calling a data scientist.
                    </h2>
                    <p class="mt-4 text-xl text-brand-brown">
                      You don’t have time to parse overloaded charts and confusing terminology. Churnkey’s best-in-class
                      analytics speak plainly&mdash;helping you and your team track boosted revenue, offer uptake,
                      recovery rates, and more.
                    </p>
                    <div class="mt-6">
                      <a
                        href="/feature/cancellation-insights"
                        class="inline-flex px-6 py-4 border border-transparent text-base font-semibold rounded-md shadow-sm text-white bg-brand-blue hover:bg-brand-blue-700"
                      >
                        Explore Metrics
                        <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs"/></span>
                      </a>
                    </div>
                    <div class="mt-8 border-t border-brand-sand pt-6">
                      <blockquote>
                        <div>
                          <p class="text-base text-brand-brown">
                            &ldquo;Because of Churnkey, our marketing team was able to design the best exit funnel that increases LTV, reduces
        churn, and gives us the right insights to reactivate users.&rdquo;
                          </p>
                        </div>
                        <footer class="mt-3">
                          <div class="flex items-center space-x-3">
                            <div class="flex-shrink-0">
                              <img
                                class="h-10 w-10 rounded-full"
                                src="~/static/images/people/jarvis-headshot.jpg"
                                alt=""
                              />
                            </div>
                            <div class="text-base font-medium text-brand-black">Austin Distel, Marketing at Jasper</div>
                          </div>
                        </footer>
                      </blockquote>
                    </div>
                  </div>
                </div>
              </div>
              <div class="mt-12 sm:mt-16 lg:mt-0">
                <div class="pl-4 -mr-48 sm:pl-6 md:-mr-16 lg:px-0 lg:m-0 lg:relative lg:h-full">
                  <img
                    class="w-full  lg:absolute lg:left-0 lg:h-full lg:w-auto lg:max-w-none"
                    src="~/static/images/samples/index/metrics.png"
                    alt="Powerful Metrics"
                  />
                </div>
              </div>
            </div>
          </div>

        </div>
      </template>
    </section>

    <div class="pt-16 md:pt-0">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-4xl mx-auto text-center">
          <h2 class="text-2xl font-semibold text-brand-black sm:text-3xl">
            A Baseline Churnkey Experience
          </h2>
        </div>
      </div>
      <div class="mt-6 pb-12 bg-white sm:pb-16">
        <div class="relative">
          <div class="absolute inset-0 h-1/2"></div>
          <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="max-w-6xl mx-auto">
              <dl class="rounded-lg bg-white sm:grid sm:grid-cols-4">
                <div class="flex flex-col p-6 text-center">
                  <dt class="order-2 mt-2 text-lg leading-6 font-medium text-gray-500">
                    Voluntary Churn Drop
                  </dt>
                  <dd class="order-1 text-4xl font-semibold text-brand-purple">
                    24%
                  </dd>
                </div>
                <div class="flex flex-col p-6 text-center">
                  <dt class="order-2 mt-2 text-lg leading-6 font-medium text-gray-500">
                    Time to Integrate
                  </dt>
                  <dd class="order-1 text-4xl font-semibold text-brand-purple">
                    35
                    <span class="hidden md:inline">minutes</span>
                    <span class="inline sm:hidden">mins</span>
                  </dd>
                </div>
                <div class="flex flex-col p-6 text-center">
                  <dt class="order-2 mt-2 text-lg leading-6 font-medium text-gray-500">
                    Avg. LTV Increase
                  </dt>
                  <dd class="order-1 text-4xl font-semibold text-brand-purple">
                    14%
                  </dd>
                </div>
                <div class="flex flex-col p-6 text-center">
                  <dt class="order-2 mt-2 text-lg leading-6 font-medium text-gray-500">
                    Recovered Payments
                  </dt>
                  <dd class="order-1 text-4xl font-semibold text-brand-purple">
                    68%
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>

    <section class="pb-16">
      <call-to-action></call-to-action>
    </section>
  </div>
</template>

<script>
import CallToAction from '@/components/UI/CallToAction.vue';
import LogoDivider from '@/components/UI/LogoDivider.vue';
import Testimonial from '@/components/UI/Testimonial.vue';

const meta = {
  title: `Retention automation for a healthier subscription business | Churnkey`,
  description: `With Churnkey, supercharge customer retention and optimize your company’s growth.`,
  image: 'https://churnkey.co/img/og-img-2024.jpg',
};

export default {
  name: 'Home',
  components: {
    LogoDivider,
    CallToAction,
    Testimonial,
  },
  data() {
    return {
      email: '',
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

<script setup>
const posts = [
  {
    id: 1,
    title: 'SaaS',
    href: 'use-case/plg-saas',
    description:
      '',
    imageUrl:
      require('@/assets/images/use-cases/industry-1.jpg'),
    bgColorClass: 'bg-brand-purple',
    date: '',
    datetime: '',
    author: {
      name: '',
      imageUrl: 
      require('@/assets/images/use-cases/saas.svg'),
    },
  },
  {
    id: 2,
    title: 'Nonprofit Fundraising',
    href: 'use-case/nonprofit',
    description:
      '',
    imageUrl:
      require('@/assets/images/use-cases/industry-2.jpg'),
    bgColorClass: 'bg-brand-blue',
    date: '',
    datetime: '',
    author: {
      name: '',
      imageUrl: 
       require('@/assets/images/use-cases/industry-2.svg'),
    },
  },
  {
    id: 3,
    title: 'News and Media',
    href: 'use-case/media',
    description:
      '',
    bgColorClass: 'bg-brand-yellow',  
    imageUrl:
      require('@/assets/images/use-cases/industry-3.jpg'),
    date: '',
    datetime: '',
    author: {
      name: '',
      imageUrl: 
       require('@/assets/images/use-cases/industry-3.svg'),
    },
  },
  // More posts...
]
</script>
