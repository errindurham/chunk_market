<template>
  <section>
    <main class="lg:relative bg-white border-2 border-brand-sand max-w-7xl mx-auto xl:rounded-3xl lg:mt-12">
      <div class="mx-auto max-w-7xl w-full pt-12 pb-12 text-center lg:py-16 lg:text-left">
        <div class="px-8 lg:px-14 lg:w-3/5">
          <div class="mb-4">
            <span class="inline-block items-center text-md font-semibold text-brand-purple space-x-1">
              A Modern Baremetrics Alternative
            </span>
          </div>
          <h1 class="text-4xl md:text-5xl font-semibold text-brand-black leading-snug md:leading-normal">
            Why choose
            <span class="text-brand-green text-highlight">Churnkey over Baremetrics?</span>
          </h1>
          <p class="mt-12 max-w-md mx-auto text-xl lg:text-2xl text-brand-brown md:mt-5 md:max-w-4xl leading-relaxed">
            <span class="font-medium text-brand-black">Baremetrics collects data. Churnkey takes action. </span>
          </p>
          <p class="mt-12 max-w-md mx-auto text-xl lg:text-2xl text-brand-brown md:mt-5 md:max-w-4xl leading-relaxed">
            <span class="font-medium text-brand-black"
              >Metrics without action is just noise. We lower your churn with Cancel Flows that make subscribers want to
              stay, Precision Retries on failed payments, and actionable data analytics. Oh, and our metrics are free.
            </span>
          </p>

          <div class="mt-10 sm:flex sm:justify-center lg:justify-start">
            <div class="rounded-md shadow cursor-pointer">
              <a
                href="/schedule-a-demo/"
                class="cursor-pointer w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-semibold rounded-md text-white bg-brand-blue hover:bg-brand-blue-700 md:py-4 md:text-lg md:px-10"
              >
                Schedule a Demo
                <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" /> </span>
              </a>
            </div>
          </div>
          <div>
            <div>
              <div class="text-brand-brown font-medium mt-6 text-md text-left inline-block mx-auto">
                <div>
                  <span class="text-brand-green">
                    <font-awesome-icon :icon="['fas', 'check']" class="mr-2" />
                  </span>
                  Start for free
                </div>
                <div class="mt-2">
                  <span class="text-brand-green">
                    <font-awesome-icon :icon="['fas', 'check']" class="mr-2" />
                  </span>
                  Pricing tailored for you
                </div>
                <div class="mt-2">
                  <span class="text-brand-green">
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
        class="relative w-full lg:absolute lg:inset-y-0 lg:right-0 lg:w-2/5 lg:h-full border-l-2 border-brand-sand md:grid content-center px-10 pb-10 rounded-tr-3xl rounded-br-3xl hidden "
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
                <div
                  class="absolute flex items-center justify-center h-10 w-10 rounded-full  bg-brand-black text-white"
                >
                  <img class="text-white h-1/3" src="~/static/images/samples/index/triangle-up.png" alt="" />
                </div>
                <p class="ml-14 text-md md:text-lg leading-6 font-medium text-brand-brown pt-2">
                  Ups expansion revenue by 9%
                </p>
              </dt>
            </div>
          </dl>
        </div>
      </div>
    </main>

    <!-- Review -->
    <div class="container max-w-screen-xl mt-20 -mb-16 lg:-mb-28 text-center">
      <p class="text-2xl md:text-2xl text-brand-black font-semibold uppercase tracking-widest">
        Read a real, recent Baremetrics review...
      </p>
    </div>

    <!-- Testimonial -->
    <section class="mt-0">
      <Testimonial image="/images/people/christian-headshot.webp">
        Baremetrics showed incorrect numbers, had flawed logic and calculations, incorrect processing of events leading
        to false conclusions,
        <span class="font-semibold text-brand-black"
          >a forecasting module that they admit is showing completely bogus data in some cases
        </span>
        - and most of their graphs are not working at all if you have any annual subscribers.

        <template v-slot:author>
          <a
            href="https://www.g2.com/products/baremetrics/reviews?utf8=%E2%9C%93&filters%5Bnps_score%5D=1&order=g2_default"
            target="blank"
            >Christian S.</a
          >
        </template>
        <template v-slot:title>
          Baremetrics Customer
        </template>
      </Testimonial>
    </section>

    <!-- Problem -->
    <main class="lg:relative bg-[#FCF7F3] max-w-6xl mx-auto pt-20 pb-10 md:rounded-3xl mt-12 mb-20">
      <section>
        <div class="container max-w-screen-xl mb-10 lg:px-20">
          <nuxt-img
            placeholder
            class="mb-10 w-16 inline-block -mt-36"
            src="/images/samples/logo-badge.svg"
            alt="No Churn"
          />
          <h2 class="text-3xl md:text-4xl font-semibold text-brand-black mb-6">
            We respect what Baremetrics achieved. But Churnkey is now moving the subscription economy forward.
          </h2>
          <p class="text-xl md:text-2xl font-medium text-brand-brown mb-6">
            Baremetrics was a pioneering product when they launched in 2013. They made SaaS metrics simple.
          </p>
          <p class="text-xl md:text-2xl font-medium text-brand-brown mb-6">
            But you’re here for a reason. After Baremetrics was acquired by private equity in 2020, their progress
            ground to a halt. Product improvements slowed while prices increased 250%. They stayed mostly a metrics
            platform. Exit surveys and dunning emails were an afterthought.
          </p>
          <p class="text-xl md:text-2xl font-medium text-brand-brown">
            So if you just want metrics without moving the needle, you might not need Churnkey. If you don't want to
            lower churn at the point of cancelLation, recover failed payments, or collect feedback at scale, then
            Baremetrics might be good enough. But if you care about lowering your churn, acting on customer feedback,
            and improving retention, then you're at home with Churnkey.
          </p>
        </div>
      </section>
    </main>

    <!-- Transition & Overview -->
    <div class="container max-w-screen-xl mt-20 md:visible text-center">
      <h2 class="md:text-5xl text-3xl font-semibold text-center text-brand-black">
        Churnkey gets
        <span class="text-brand-green">materially better outcomes</span>
        for high-volume subscription businesses.
      </h2>
      <div class="container max-w-screen-2xl mt-18 lg:px-20">
        <nuxt-img placeholder class="my-10" src="/images/samples/index/mrr-hero.png" alt="Your MRR on Churnkey" />
      </div>
      <div class="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
        <dl class="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
          <div class="flex flex-col text-left">
            <dt class="text-base font-semibold leading-">
              <div class="mb-6 flex h-10 w-10 rounded-lg">
                <img src="~/static/images/brand/nav-cancel-flows.svg" />
              </div>
              Save more cancelling customers
            </dt>
            <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
              <p class="flex-auto">
                Baremetrics doesn't save, they survey. We allow you to automatically pause, discount, and change
                subscriptions to keep customers for longer. Lower cancellations automatically while making customers
                happier and driving more revenue. Don't you deserve the best cancellation flow in the business?
              </p>
              <p class="mt-6">
                <a href="/feature/cancel-flows" class="text-base font-semibold leading-7 text-indigo-600"
                  >Learn more <span aria-hidden="true">→</span></a
                >
              </p>
            </dd>
          </div>
          <div class="flex flex-col text-left">
            <dt class="text-base font-semibold leading-7 text-brand-black">
              <div class="mb-6 flex h-10 w-10 rounded-lg">
                <img src="~/static/images/brand/nav-recovery.svg" />
              </div>
              Recover more failed payments
            </dt>
            <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
              <p class="flex-auto">
                Baremetrics sends emails, but does nothing to recover failed payments. Our average recovery rates are
                above 64% and we've seen numbers as high as 89% using our dunning emails and Precision Retries. So get
                paid before it's too late, without having to become a payment recovery expert.
              </p>
              <p class="mt-6">
                <a href="/feature/dunning" class="text-base font-semibold leading-7 text-indigo-600"
                  >Learn more <span aria-hidden="true">→</span></a
                >
              </p>
            </dd>
          </div>
          <div class="flex flex-col text-left">
            <dt class="text-base font-semibold leading-7 text-brand-black">
              <div class="mb-6 flex h-10 w-10 rounded-lg">
                <img src="~/static/images/brand/nav-timelines.svg" />
              </div>
              Increase customer LTV by 28%
            </dt>
            <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
              <p class="flex-auto">
                We handle every customer touchpoint that Baremetrics does and some that they don't—failed payments
                retries, cancellations, subscription pauses, automatic subscription changes. That means that your
                customers will be more likely to return again and again.
              </p>
              <p class="mt-6">
                <a href="/feature/cancellation-insights" class="text-base font-semibold leading-7 text-indigo-600"
                  >Learn more <span aria-hidden="true">→</span></a
                >
              </p>
            </dd>
          </div>
        </dl>
      </div>
      <div class="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
        <dl class="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
          <div class="flex flex-col text-left">
            <dt class="text-base font-semibold leading-">
              <div class="mb-6 flex h-10 w-10 rounded-lg">
                <img src="~/static/images/brand/nav-reactivations.svg" />
              </div>
              Reactivation campaigns with the best targeting
            </dt>
            <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
              <p class="flex-auto">
                We've seen win-back campaigns running at a 34% reactivation rate. Why? Because of our effortless
                segmentation: cancellation reason, Customer Health score, sentiment, and more capabilities that
                Baremetrics doesn't have.
              </p>
              <p class="mt-6">
                <a href="/feature/reactivations" class="text-base font-semibold leading-7 text-indigo-600"
                  >Learn more <span aria-hidden="true">→</span></a
                >
              </p>
            </dd>
          </div>
          <div class="flex flex-col text-left">
            <dt class="text-base font-semibold leading-7 text-brand-black">
              <div class="mb-6 flex h-10 w-10 rounded-lg">
                <img src="~/static/images/brand/nav-insight-ai.svg" />
              </div>
              Analyze messy product feedback at scale
            </dt>
            <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
              <p class="flex-auto">
                Churnkey gathers so much data at these delicate customer touchpoints that can change the trajectory of
                your business for the better. The only problem? Making sense of it. That's why our AI gets to work for
                you: categorizing everything for your teams.
              </p>
              <p class="mt-6">
                <a href="/feature/customer-insights-ai" class="text-base font-semibold leading-7 text-indigo-600"
                  >Learn more <span aria-hidden="true">→</span></a
                >
              </p>
            </dd>
          </div>
          <div class="flex flex-col text-left">
            <dt class="text-base font-semibold leading-7 text-brand-black">
              <div class="mb-6 flex h-10 w-10 rounded-lg">
                <img src="~/static/images/brand/nav-customer-health.svg" />
              </div>
              Predict customer churn likelihood
            </dt>
            <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
              <p class="flex-auto">
                Your teams have to do more with less, now, and we're well aware of that. Customer churn prediction helps
                you be more strategic with your team's time, so they know when to engage your best customers, predict
                at-risk revenue, and track feedback trends.
              </p>
              <p class="mt-6">
                <a href="/feature/customer-health" class="text-base font-semibold leading-7 text-indigo-600"
                  >Learn more <span aria-hidden="true">→</span></a
                >
              </p>
            </dd>
          </div>
        </dl>
      </div>
    </div>

    <!-- Logocloud -->
    <div class="container max-w-screen-xl mt-40 text-center">
      <p class="text-2xl md:text-2xl text-brand-black font-semibold uppercase tracking-widest">
        Churnkey handles retention for modern, <span class="text-brand-green">customer-obsessed teams</span>...
      </p>
    </div>

    <div class="w-full overflow-hidden">
      <div class="companies__scroll flex w-screen items-center mt-12">
        <nuxt-img placeholder class="h-5" src="/images/logocloud/explodingtopics.svg" alt="Exploding Topics" />
        <nuxt-img placeholder class="h-7" src="/images/logocloud/jasper.svg" alt="Jasper" />
        <nuxt-img placeholder class="h-7" src="/images/logocloud/luxalgo.png" alt="LuxAlgo" />
        <nuxt-img placeholder class="h-7" src="/images/logocloud/wellsaid.svg" alt="Wellsaid Labs" />
        <nuxt-img placeholder class="h-7" src="/images/logocloud/buildertrend.svg" alt="Buildertrend" />
        <nuxt-img placeholder class="h-7" src="/images/logocloud/mobbin.svg" alt="Mobbin" />
        <nuxt-img placeholder class="h-6" src="/images/logocloud/veed.svg" alt="VEED.io" />
        <nuxt-img placeholder class="h-8" src="/images/logocloud/sudowrite-logo.svg" alt="Sudowrite" />
        <nuxt-img placeholder class="h-6" src="/images/logocloud/everbee.svg" alt="EverBee" />
        <nuxt-img placeholder class="h-8" src="/images/logocloud/copy.ai.svg" alt="Copy.ai" />
        <nuxt-img placeholder class="h-8" src="/images/logocloud/jenni.svg" alt="Jenni.ai" />
        <nuxt-img placeholder class="h-7" src="/images/logocloud/rb2b.png" alt="RB2B" />
        <nuxt-img placeholder class="h-7" src="/images/logocloud/cometly.svg" alt="Cometly" />
        <nuxt-img placeholder class="h-8" src="/images/logocloud/savvycal.svg" alt="SavvyCal" />
        <nuxt-img placeholder class="h-9" src="/images/logocloud/castos.svg" alt="Castos" />
        <nuxt-img placeholder class="h-8" src="/images/logocloud/faredrop.svg" alt="Faredrop" />
        <nuxt-img placeholder class="h-6" src="/images/logocloud/hostifi.png" alt="HostiFi" />
        <nuxt-img placeholder class="h-5" src="/images/logocloud/explodingtopics.svg" alt="Exploding Topics" />
        <nuxt-img placeholder class="h-7" src="/images/logocloud/jasper.svg" alt="Jasper" />
        <nuxt-img placeholder class="h-7" src="/images/logocloud/luxalgo.png" alt="LuxAlgo" />
        <nuxt-img placeholder class="h-7" src="/images/logocloud/wellsaid.svg" alt="Wellsaid Labs" />
        <nuxt-img placeholder class="h-7" src="/images/logocloud/buildertrend.svg" alt="Buildertrend" />
        <nuxt-img placeholder class="h-7" src="/images/logocloud/mobbin.svg" alt="Mobbin" />
        <nuxt-img placeholder class="h-6" src="/images/logocloud/veed.svg" alt="VEED.io" />
        <nuxt-img placeholder class="h-8" src="/images/logocloud/sudowrite-logo.svg" alt="Sudowrite" />
        <nuxt-img placeholder class="h-6" src="/images/logocloud/everbee.svg" alt="EverBee" />
        <nuxt-img placeholder class="h-8" src="/images/logocloud/copy.ai.svg" alt="Copy.ai" />
        <nuxt-img placeholder class="h-8" src="/images/logocloud/jenni.svg" alt="Jenni.ai" />
        <nuxt-img placeholder class="h-7" src="/images/logocloud/rb2b.png" alt="RB2B" />
        <nuxt-img placeholder class="h-7" src="/images/logocloud/cometly.svg" alt="Cometly" />
        <nuxt-img placeholder class="h-8" src="/images/logocloud/savvycal.svg" alt="SavvyCal" />
        <nuxt-img placeholder class="h-9" src="/images/logocloud/castos.svg" alt="Castos" />
        <nuxt-img placeholder class="h-8" src="/images/logocloud/faredrop.svg" alt="Faredrop" />
        <nuxt-img placeholder class="h-6" src="/images/logocloud/hostifi.png" alt="HostiFi" />
      </div>
    </div>

    <div class="bg-white pt-24">
      <div class="container max-w-screen-xl mt-12 md:visible text-center">
        <div class="mx-auto lg:text-center">
          <h2 class="md:text-5xl text-3xl font-semibold text-center text-brand-black">
            The top reasons teams
            <span class="text-brand-green">choose Churnkey over Baremetrics</span>.
          </h2>
          <p class="mt-6 text-2xl text-brand-brown font-medium">
            Baremetrics collects data. Churnkey takes action.
          </p>
        </div>
        <div class="mx-auto mt-12 max-w-2xl lg:max-w-none">
          <dl class="grid max-w-xl grid-cols-1 gap-x-8 gap-y-8 lg:max-w-none lg:grid-cols-3">
            <div class="flex flex-col text-left">
              <dt class="text-base font-semibold leading-">
                <div class="mb-6 flex h-10 w-10 rounded-full bg-brand-light-blue align-center">
                  <div class="font-semibold pt-1.5 inline-block align-middle text-brand-blue h-10 w-10 text-center">
                    1
                  </div>
                </div>
                We work to lower your churn
              </dt>
              <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
                <p class="flex-auto">
                  Baremetrics offers surveys without saves, emails without recovery. They have data, but we take action.
                  We'll get your churn lower than ever with our Cancel Flows, Precision Retries, and AI analysis.
                </p>
              </dd>
            </div>
            <div class="flex flex-col text-left">
              <dt class="text-base font-semibold leading-7 text-brand-black">
                <div class="mb-6 flex h-10 w-10 rounded-full bg-brand-light-blue align-center">
                  <div class="font-semibold pt-1.5 inline-block align-middle text-brand-blue h-10 w-10 text-center">
                    2
                  </div>
                </div>
                Our product respects what works
              </dt>
              <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
                <p class="flex-auto">
                  We add products that we ourselves use and need. Churnkey lets you make changes to customer
                  subscriptions to keep them around longer. Baremetrics only offers surveys and emails as an
                  afterthought to their analytics.
                </p>
              </dd>
            </div>
            <div class="flex flex-col text-left">
              <dt class="text-base font-semibold leading-7 text-brand-black">
                <div class="mb-6 flex h-10 w-10 rounded-full bg-brand-light-blue align-center">
                  <div class="font-semibold pt-1.5 inline-block align-middle text-brand-blue h-10 w-10 text-center">
                    3
                  </div>
                </div>
                Reporting you can (actually) trust
              </dt>
              <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
                <p class="flex-auto">
                  Ever since their private equity acquisition, Baremetrics's gotten a little dusty and slow. On the
                  contrary, we're using the latest APIs and databases so you don't have to wait for results. Ever.
                </p>
              </dd>
            </div>
            <div class="flex flex-col text-left">
              <dt class="text-base font-semibold leading-7 text-brand-black">
                <div class="mb-6 flex h-10 w-10 rounded-full bg-brand-light-blue align-center">
                  <div class="font-semibold pt-1.5 inline-block align-middle text-brand-blue h-10 w-10 text-center">
                    4
                  </div>
                </div>
                Transparent pricing, built for ROI
              </dt>
              <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
                <p class="flex-auto">
                  Every pricing plan is built for the unique needs of your business. No funny games. No fuzzy baselines.
                  No 250% price hikes to existing subscribers. We work with you on pricing and offer a 5-10x ROI
                  guarantee, always.
                </p>
              </dd>
            </div>
            <div class="flex flex-col text-left">
              <dt class="text-base font-semibold leading-7 text-brand-black">
                <div class="mb-6 flex h-10 w-10 rounded-full bg-brand-light-blue align-center">
                  <div class="font-semibold pt-1.5 inline-block align-middle text-brand-blue h-10 w-10 text-center">
                    5
                  </div>
                </div>
                Daily product updates
              </dt>
              <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
                <p class="flex-auto">
                  Free from the shackles of private equity and profit-at-all-costs, our platform is thriving and is
                  growing stronger every day.
                </p>
              </dd>
            </div>
            <div class="flex flex-col text-left">
              <dt class="text-base font-semibold leading-7 text-brand-black">
                <div class="mb-6 flex h-10 w-10 rounded-full bg-brand-light-blue align-center">
                  <div class="font-semibold pt-1.5 inline-block align-middle text-brand-blue h-10 w-10 text-center">
                    6
                  </div>
                </div>
                A support team who cares (and is timely)
              </dt>
              <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
                <p class="flex-auto">
                  Response times, thoughtfulness, and thoroughness are staples of our culture. We are always working to
                  prove that we're your trusted retention advisers—from implementation and beyond.
                </p>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>

    <!--  Alternating TUI -->
    <template>
      <div class="relative bg-white py-16 overflow-hidden">
        <div class="relative">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-16 lg:max-w-none lg:mx-0 lg:px-0 mt-16">
              <div>
                <div class="uppercase tracking-widest text-sm font-semibold text-brand-purple">
                  Reduce Voluntary Churn
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-semibold text-brand-black">
                    Deploy unlimited, personalized, A/B-tested Cancel Flows at scale.
                  </h2>
                  <dl class="mt-6 max-w-xl space-y-8 text-base leading-7 text-brand-brown lg:max-w-none">
                    <div class="relative pl-9">
                      <dt class="inline font-semibold text-brand-black">
                        <img class="absolute left-1 top-1 h-5 w-5" src="/images/brand/nav-check.svg" />
                        With Churnkey &mdash;
                      </dt>
                      {{ ' ' }}
                      <dd class="inline">
                        you can create dynamic cancellation experiences without any code changes. Segment your best,
                        worst, and every customer in between. All with bespoke flows, offers, and copy, pushed live with
                        one click. That's why our flows have the highest save rates in the business. And have we
                        mentioned the Pause Wall? It'll blow your mind.
                      </dd>
                    </div>
                  </dl>
                  <dl class="mt-6 max-w-xl space-y-8 text-base leading-7 text-brand-brown lg:max-w-none">
                    <div class="relative pl-9">
                      <dt class="inline font-semibold text-brand-black">
                        <img class="absolute left-1 top-1 h-5 w-5" src="/images/brand/nav-x.svg" />
                        With Baremetrics &mdash;
                      </dt>
                      {{ ' ' }}
                      <dd class="inline">
                        send everyone through the same static survey, using outdated practices. Want to ofer customers a
                        pause, a plan change, or ask them to contact you? Too bad.
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
            <div class="mt-12 sm:mt-16 lg:mt-0">
              <div class="pl-4 -mr-48 sm:pl-6 md:-mr-16 lg:px-0 lg:m-0 lg:relative lg:h-full">
                <nuxt-img
                  loading="lazy"
                  placeholder
                  class="w-full  lg:absolute lg:left-0 lg:h-full lg:w-auto lg:max-w-none"
                  src="/images/samples/index/cancel-flows-v2.jpg"
                  alt="Personalized Cancel Flows"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="mt-16">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-32 lg:max-w-none lg:mx-0 lg:px-0 lg:col-start-2">
              <div>
                <div class="uppercase tracking-widest text-sm font-semibold text-brand-purple">
                  Recover Failed Payments
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-semibold text-brand-black">
                    Turn on the next generation of payment recovery in one sitting.
                  </h2>
                  <dl class="mt-6 max-w-xl space-y-8 text-base leading-7 text-brand-brown lg:max-w-none">
                    <div class="relative pl-9">
                      <dt class="inline font-semibold text-brand-black">
                        <img class="absolute left-1 top-1 h-5 w-5" src="/images/brand/nav-check.svg" />
                        With Churnkey &mdash;
                      </dt>
                      {{ ' ' }}
                      <dd class="inline">
                        you'll leverage our machine learning models, powerful Precision Retries, innovative Dunning
                        Offers, segmented campaigns, one-click card update flows, and in-app Pay Wall to deploy a 360°,
                        white-labeled dunning solution that's seeing recovery rates at nearly 90%.
                      </dd>
                    </div>
                  </dl>
                  <dl class="mt-6 max-w-xl space-y-8 text-base leading-7 text-brand-brown lg:max-w-none">
                    <div class="relative pl-9">
                      <dt class="inline font-semibold text-brand-black">
                        <img class="absolute left-1 top-1 h-5 w-5" src="/images/brand/nav-x.svg" />
                        With Baremetrics &mdash;
                      </dt>
                      {{ ' ' }}
                      <dd class="inline">
                        send everyone the same, tired email campaigns begging them to fill in their card information. No
                        automatic retries, in-app Pay Walls, or other recovery methods.
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
            <div class="mt-12 sm:mt-16 lg:mt-0 lg:col-start-1">
              <div class="pr-4 -ml-48 sm:pr-6 md:-ml-16 lg:px-0 lg:m-0 lg:relative lg:h-full">
                <nuxt-img
                  loading="lazy"
                  placeholder
                  class="w-full lg:absolute lg:right-0 lg:h-full lg:w-auto lg:max-w-none"
                  src="/images/samples/index/dunning-v2.jpg"
                  alt="Failed Payment Recoveries"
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
                  Win Back Former Customers
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-semibold text-brand-black">
                    Leverage our platform to create insanely targeted win-back campaigns.
                  </h2>
                  <dl class="mt-6 max-w-xl space-y-8 text-base leading-7 text-brand-brown lg:max-w-none">
                    <div class="relative pl-9">
                      <dt class="inline font-semibold text-brand-black">
                        <img class="absolute left-1 top-1 h-5 w-5" src="/images/brand/nav-check.svg" />
                        With Churnkey &mdash;
                      </dt>
                      {{ ' ' }}
                      <dd class="inline">
                        you can take Cancel Flow responses, Customer Health scores, sentiment, risk level, and all the
                        metadata you can ever imagine to create the most targeted reactivation campaigns in the
                        industry. That's why our customers are winning back up to 34% of their old customers.
                      </dd>
                    </div>
                  </dl>
                  <dl class="mt-6 max-w-xl space-y-8 text-base leading-7 text-brand-brown lg:max-w-none">
                    <div class="relative pl-9">
                      <dt class="inline font-semibold text-brand-black">
                        <img class="absolute left-1 top-1 h-5 w-5" src="/images/brand/nav-x.svg" />
                        With Baremetrics &mdash;
                      </dt>
                      {{ ' ' }}
                      <dd class="inline">
                        you know the drill: send everyone the same, supposedly-optimized, vanilla win-back campaigns
                        that may or may not perform. Hint: they don't. Not like ours.
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
            <div class="mt-12 sm:mt-16 lg:mt-0">
              <div class="pl-4 -mr-48 sm:pl-6 md:-mr-16 lg:px-0 lg:m-0 lg:relative lg:h-full">
                <nuxt-img
                  loading="lazy"
                  placeholder
                  class="w-full lg:absolute lg:left-0 lg:h-full lg:w-auto lg:max-w-none"
                  src="/images/samples/features/reactivations/feature-1.jpg"
                  alt="Churnkey Reactivations"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="mt-16">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-32 lg:max-w-none lg:mx-0 lg:px-0 lg:col-start-2">
              <div>
                <div class="uppercase tracking-widest text-sm font-semibold text-brand-purple">
                  Make Better Product Decisions
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-semibold text-brand-black">
                    Make sense of all of your feedback—qualitative and quantitative—with our Insights AI.
                  </h2>
                  <dl class="mt-6 max-w-xl space-y-8 text-base leading-7 text-brand-brown lg:max-w-none">
                    <div class="relative pl-9">
                      <dt class="inline font-semibold text-brand-black">
                        <img class="absolute left-1 top-1 h-5 w-5" src="/images/brand/nav-check.svg" />
                        With Churnkey &mdash;
                      </dt>
                      {{ ' ' }}
                      <dd class="inline">
                        you'll collect lots of feedback. So much that it might feel overwhelming. What do you with it?
                        Who should read it? We get it. That's why our AI gets to work for you, categorizing, collating,
                        and organizing everything. So your teams—product, marketing, support, you name it—can make
                        informed bets on what to improve next. After all, who else is going to do this for you?
                      </dd>
                    </div>
                  </dl>
                  <dl class="mt-6 max-w-xl space-y-8 text-base leading-7 text-brand-brown lg:max-w-none">
                    <div class="relative pl-9">
                      <dt class="inline font-semibold text-brand-black">
                        <img class="absolute left-1 top-1 h-5 w-5" src="/images/brand/nav-x.svg" />
                        With Baremetrics &mdash;
                      </dt>
                      {{ ' ' }}
                      <dd class="inline">
                        have fun figuring out what customers wanted when they said you were missing features. You can't
                        ask follow up questions and have to sift through all the replies manually.
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
            <div class="mt-12 sm:mt-16 lg:mt-0 lg:col-start-1">
              <div class="pr-4 -ml-48 sm:pr-6 md:-ml-16 lg:px-0 lg:m-0 lg:relative lg:h-full">
                <nuxt-img
                  loading="lazy"
                  placeholder
                  class="w-full lg:absolute lg:right-0 lg:h-full lg:w-auto lg:max-w-none"
                  src="/images/samples/features/insights-ai/feature-1.png"
                  alt="Effortless Feedback Analysis"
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
                  Transparent Pricing
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-semibold text-brand-black">
                    We price everything so that it makes sense for you, not for Baremetrics.
                  </h2>
                  <dl class="mt-6 max-w-xl space-y-8 text-base leading-7 text-brand-brown lg:max-w-none">
                    <div class="relative pl-9">
                      <dt class="inline font-semibold text-brand-black">
                        <img class="absolute left-1 top-1 h-5 w-5" src="/images/brand/nav-check.svg" />
                        With Churnkey &mdash;
                      </dt>
                      {{ ' ' }}
                      <dd class="inline">
                        pricing is built for your specific needs, based on your business' unique metrics, with full
                        awareness of factors like seasonality and margin pressures. With all of this in mind, we ensure
                        your pricing is always fair and sees at least 10x ROI.
                      </dd>
                    </div>
                  </dl>
                  <dl class="mt-6 max-w-xl space-y-8 text-base leading-7 text-brand-brown lg:max-w-none">
                    <div class="relative pl-9">
                      <dt class="inline font-semibold text-brand-black">
                        <img class="absolute left-1 top-1 h-5 w-5" src="/images/brand/nav-x.svg" />
                        With Baremetrics &mdash;
                      </dt>
                      {{ ' ' }}
                      <dd class="inline">
                        if you're at scale, there are murky baselines and take rates. If you're just starting out,
                        they'll promise you the world for a low, fixed price. But the story changes quickly when you
                        find success. Like when they raised prices by 250% for all their customers.
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
            <div class="mt-12 sm:mt-16 lg:mt-0">
              <div class="pl-4 -mr-48 sm:pl-6 md:-mr-16 lg:px-0 lg:m-0 lg:relative lg:h-full">
                <nuxt-img
                  loading="lazy"
                  placeholder
                  class="w-full lg:absolute lg:left-0 lg:h-full lg:w-auto lg:max-w-none"
                  src="/images/samples/features/cancel-flows/feature-2.svg"
                  alt="Pricing that Makes Sense for You"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="mt-16">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-32 lg:max-w-none lg:mx-0 lg:px-0 lg:col-start-2">
              <div>
                <div class="uppercase tracking-widest text-sm font-semibold text-brand-purple">
                  Free Your Data
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-semibold text-brand-black">
                    Pipe your data anywhere within your organization, with whatever method you choose.
                  </h2>
                  <dl class="mt-6 max-w-xl space-y-8 text-base leading-7 text-brand-brown lg:max-w-none">
                    <div class="relative pl-9">
                      <dt class="inline font-semibold text-brand-black">
                        <img class="absolute left-1 top-1 h-5 w-5" src="/images/brand/nav-check.svg" />
                        With Churnkey &mdash;
                      </dt>
                      {{ ' ' }}
                      <dd class="inline">
                        send data out to our Slack App, Stripe App, Data API, or webhooks. It's up to you. Churnkey
                        collects such rich product- and customer-centric data that can be used by any team within your
                        company to make better decisions.
                      </dd>
                    </div>
                  </dl>
                  <dl class="mt-6 max-w-xl space-y-8 text-base leading-7 text-brand-brown lg:max-w-none">
                    <div class="relative pl-9">
                      <dt class="inline font-semibold text-brand-black">
                        <img class="absolute left-1 top-1 h-5 w-5" src="/images/brand/nav-x.svg" />
                        With Baremetrics &mdash;
                      </dt>
                      {{ ' ' }}
                      <dd class="inline">
                        your rich metrics and insights are stuck within a that hasn't improved in a decade. Data you
                        collect fresh will always be at risk of being orphaned.
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
            <div class="mt-8 mb-16 lg:mt-0 lg:col-start-1">
              <div class="pr-4 -ml-48 sm:pr-6 md:-ml-16 lg:px-0 lg:m-0 lg:relative lg:h-full">
                <nuxt-img
                  loading="lazy"
                  placeholder
                  class="w-full lg:absolute lg:right-0 lg:h-full lg:w-auto lg:max-w-none"
                  src="/images/samples/features/customer-health/feature-6.svg"
                  alt="Free Your Data"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>

    <!-- Feature Matrix-->
    <FeatureGrid />

    <div class="">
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
  </section>
</template>

<script>
import CallToAction from '@/components/UI/CallToAction.vue';
import LogoDivider from '@/components/UI/LogoDivider.vue';
import Testimonial from '@/components/UI/Testimonial.vue';

const meta = {
  title: `Baremetrics vs. Churnkey: Why Churnkey is the Best Alternative`,
  description: `Compare two of the top-rated retention automation platforms, Churnkey and Baremetrics, to help you decide which retention platform is right for your business.`,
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
