<template>
    <div>
      <main class="lg:relative bg-white border-2 border-brand-sand max-w-7xl mx-auto xl:rounded-3xl lg:mt-12">
        <div class="mx-auto max-w-7xl w-full pt-12 pb-12 text-center lg:py-24 lg:text-left">
          <div class="px-8 lg:px-14 lg:w-3/5">
            <div class="mb-4">
                <span class="inline-block items-center text-md font-semibold text-brand-purple space-x-1">
                  A Modern ProfitWell Alternative
                </span>
          </div>
            <h1 class="text-4xl md:text-5xl font-semibold text-brand-black leading-snug md:leading-normal">
                Why choose
                <span class="text-brand-green text-highlight">Churnkey over ProfitWell?</span>
            </h1>
            <p class="mt-12 max-w-md mx-auto text-xl lg:text-2xl text-brand-brown md:mt-5 md:max-w-4xl leading-relaxed">
              <span class="font-medium text-brand-black">Churnkey is the modern ProfitWell alternative that supercharges all aspects of customer retention, treats your customers with respect, empowers all of your internal teams, and accelerates revenue growth. 
              </span>
            </p>
            <div class="mt-10 sm:flex sm:justify-center lg:justify-start">
              <div class="rounded-md shadow cursor-pointer">
                <a
                  href="/pricing/"
                  class="cursor-pointer w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-semibold rounded-md text-white bg-brand-blue hover:bg-brand-blue-700 md:py-4 md:text-lg md:px-10"
                >
                  Choose Churnkey
                  <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" /> </span>
                </a>
              </div>
              <div class="mt-3 rounded-md shadow sm:mt-0 sm:ml-3 cursor-pointer">
                <a
                href="/schedule-a-demo/"
                  class="w-full cursor-pointer flex items-center justify-center px-8 py-3 border border-transparent text-base font-semibold rounded-md text-brand-blue bg-white hover:bg-gray-50 md:py-4 md:text-lg md:px-10"
                >
                  Get a Demo
                  <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs"/></span>
                </a>
              </div>
            </div>
          </div>
        </div>
        
        <div class="relative w-full lg:absolute lg:inset-y-0 lg:right-0 lg:w-2/5 lg:h-full border-l-2 border-brand-sand md:grid content-center px-10 pb-10 rounded-tr-3xl rounded-br-3xl hidden ">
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
      <div class="container max-w-screen-xl mt-20 -mb-28 text-center">
        <p class="text-2xl md:text-2xl text-brand-black font-bold uppercase tracking-widest">
        This is a real, recent ProfitWell review...
        </p>
      </div>
  
      <!-- Testimonial -->
      <section class="mt-0">
        <Testimonial image="/images/people/charley-headshot.jpeg">
            ProfitWell's reporting is slow to update. It will sometimes take hours for changes to show up. <span class="font-semibold text-brand-black">It's almost like they have someone manually updating the data</span>. Also, it appears that they haven't updated the user interface in 5 years at least. They are ready to have a worthwhile competitor.
  
  
          <template v-slot:author>
            <a href="https://www.capterra.com/p/151328/ProfitWell/reviews/6006278/" target="blank">Ben N.</a>
          </template>
          <template v-slot:title>
            ProfitWell Customer
          </template>
        </Testimonial>
      </section>
  
  
  
      <!-- Problem -->
      <main class="lg:relative bg-[#FCF7F3] max-w-6xl mx-auto pt-20 pb-10 md:rounded-3xl lg:mt-12 mb-20">
        <section>
          <div class="container max-w-screen-xl mb-10 lg:px-20">
            <nuxt-img placeholder class="mb-10 w-16 inline-block -mt-36" src="/images/samples/logo-badge.svg" alt="No Churn" />
            <h2 class="text-3xl md:text-4xl font-semibold text-brand-black mb-6">
                We respect what ProfitWell achieved. But Churnkey is now moving the subscription industry forward. 
            </h2>
            <p class="text-xl md:text-2xl font-medium text-brand-brown mb-6">
                ProfitWell was a pioneering product when they launched in 2012. Modern churn reduction software wouldn’t be what it is today without them. 
            </p>
            <p class="text-xl md:text-2xl font-medium text-brand-brown mb-6">
                But you’re here for a reason. After ProfitWell was acquired by Paddle in 2022, their progress froze. Metrics became unreliable. Retain products went into maintenance mode. Paddle’s sales reps started showing up in ProfitWell customers’ inboxes. And on top of that, existing customers still need to email ProfitWell Support to make any edits or customizations. 
            </p>
            <p class="text-xl md:text-2xl font-medium text-brand-brown">
                So if you’re okay with entrusting both critical and sensitive customer-facing retention operations to an outdated and fraying platform, then Churnkey isn’t a good fit for you. But if you care about offering world-class customer experiences, empowering your teams to do their best work, and improving every aspect of customer retention, then you’re at home with Churnkey. 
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
      <div class="container max-w-screen-xl mt-18 lg:px-20">
          <nuxt-img placeholder class="my-10" src="/images/samples/index/mrr-hero.png" alt="Your MRR on Churnkey" />
          <p class="text-xl md:text-3xl font-medium text-brand-brown">
          </p>
    </div>  
      <div class="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
        <dl class="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
          <div class="flex flex-col text-left">
            <dt class="text-base font-semibold leading-">
              <div class="mb-6 flex h-10 w-10 rounded-lg">
                <img src="~/static/images/brand/nav-cancel-flows.svg" />
              </div>
              Reduce voluntary churn up to 54%
            </dt>
            <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
              <p class="flex-auto">
                Our average save rates are nearly 2x that of ProfitWell. Lower cancellations automatically while making customers happier and driving more revenue. Don't you deserve the best cancellation flow in the business?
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
              Recover up to 89% of failed payments
            </dt>
            <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
              <p class="flex-auto">
                Get paid before it's too late, without having to become a payment recovery expert. Optimized by AI
                models, ready to go in minutes. Recover up to 89% of failed payments.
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
                See how healthy your customer base is at a glance. Understand the top reasons why they leave your
                product and what made them stay. Keep an eye on accounts that seem to be thinking about leaving.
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
              Reactivate up to 34% of former customers
            </dt>
            <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
              <p class="flex-auto">
                Lower cancellations automatically while making customers happier and driving more revenue. Use the best
                cancel flow in the business and reduce active churn up to 54%.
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
                <img src="~/static/images/brand/nav-insight-ai.svg" />
              </div>
              Analyze messy product feedback at scale
            </dt>
            <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
              <p class="flex-auto">
                Get paid before it's too late, without having to become a payment recovery expert. Optimized by AI
                models, ready to go in minutes. Recover up to 89% of failed payments.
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
                <img src="~/static/images/brand/nav-customer-health.svg" />
              </div>
              Predict customer churn likelihood
            </dt>
            <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
              <p class="flex-auto">
                See how healthy your customer base is at a glance. Understand the top reasons why they leave your
                product and what made them stay. Keep an eye on accounts that seem to be thinking about leaving.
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
    </div>

    <!-- Logocloud -->
<div class="container max-w-screen-xl mt-40 text-center">
<p class="text-2xl md:text-2xl text-brand-black font-bold uppercase tracking-widest">
    Handling retention for modern, <span class="text-brand-green">customer-obsessed teams</span>...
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
  

<div class="bg-white pt-24">
<div class="container max-w-screen-xl mt-12 md:visible text-center">
    <div class="mx-auto lg:text-center">
        <h2 class="md:text-5xl text-3xl font-semibold text-center text-brand-black">
        The top reasons teams 
        <span class="text-brand-green">choose Churnkey over ProfitWell</span>.
      </h2>      
      <p class="mt-6 text-2xl text-brand-brown font-medium">
        Don’t box yourself into ProfitWell’s dying ecosystem. Let Churnkey handle retention for you so you can get back to building your product and growing revenue. 
    </p>
    </div>
    <div class="mx-auto mt-12 max-w-2xl lg:max-w-none">
        <dl class="grid max-w-xl grid-cols-1 gap-x-8 gap-y-8 lg:max-w-none lg:grid-cols-3">
          <div class="flex flex-col text-left">
            <dt class="text-base font-semibold leading-">
              <div class="mb-6 flex h-10 w-10 rounded-full bg-brand-light-blue align-center">
                <div class="font-bold pt-1.5 inline-block align-middle text-brand-blue h-10 w-10 text-center">1</div>
              </div>
             We don't get in your way
            </dt>
            <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
              <p class="flex-auto">
                We'll start ingesting your data down to the invoice level as you get your account ready to launch.
              </p>
            </dd>
          </div>
          <div class="flex flex-col text-left">
            <dt class="text-base font-semibold leading-7 text-brand-black">
              <div class="mb-6 flex h-10 w-10 rounded-full bg-brand-light-blue align-center">
                <div class="font-bold pt-1.5 inline-block align-middle text-brand-blue h-10 w-10 text-center">2</div>
              </div>
              Our product respects your processes
            </dt>
            <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
              <p class="flex-auto">
                From pauses to plan changes to discounts and everything in between, Churnkey uses all the tools at our
                disposal to reduce voluntary churn.
              </p>
            </dd>
          </div>
          <div class="flex flex-col text-left">
            <dt class="text-base font-semibold leading-7 text-brand-black">
              <div class="mb-6 flex h-10 w-10 rounded-full bg-brand-light-blue align-center">
                <div class="font-bold pt-1.5 inline-block align-middle text-brand-blue h-10 w-10 text-center">3</div>
              </div>
              Reporting you can (actually) trust
            </dt>
            <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
              <p class="flex-auto">
                From pauses to plan changes to discounts and everything in between, Churnkey uses all the tools at our
                disposal to reduce voluntary churn.
              </p>
            </dd>
          </div>
          <div class="flex flex-col text-left">
            <dt class="text-base font-semibold leading-7 text-brand-black">
              <div class="mb-6 flex h-10 w-10 rounded-full bg-brand-light-blue align-center">
                <div class="font-bold pt-1.5 inline-block align-middle text-brand-blue h-10 w-10 text-center">4</div>
              </div>
              Transparent pricing, built for ROI
            </dt>
            <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
              <p class="flex-auto">
                From pauses to plan changes to discounts and everything in between, Churnkey uses all the tools at our
                disposal to reduce voluntary churn.
              </p>
            </dd>
          </div>
          <div class="flex flex-col text-left">
            <dt class="text-base font-semibold leading-7 text-brand-black">
              <div class="mb-6 flex h-10 w-10 rounded-full bg-brand-light-blue align-center">
                <div class="font-bold pt-1.5 inline-block align-middle text-brand-blue h-10 w-10 text-center">5</div>
              </div>
              Daily product updates 
            </dt>
            <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
              <p class="flex-auto">
                From pauses to plan changes to discounts and everything in between, Churnkey uses all the tools at our
                disposal to reduce voluntary churn.
              </p>
            </dd>
          </div>
          <div class="flex flex-col text-left">
            <dt class="text-base font-semibold leading-7 text-brand-black">
              <div class="mb-6 flex h-10 w-10 rounded-full bg-brand-light-blue align-center">
                <div class="font-bold pt-1.5 inline-block align-middle text-brand-blue h-10 w-10 text-center">6</div>
              </div>
              A support team who cares (and is timely)
            </dt>
            <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
              <p class="flex-auto">
                From pauses to plan changes to discounts and everything in between, Churnkey uses all the tools at our
                disposal to reduce voluntary churn.
              </p>
            </dd>
          </div>
        </dl>
      </div>
  </div>
</div>

    <!--  Alternating TUI -->
    <template>
      <div class="relative bg-white pb-16 overflow-hidden">
        <div class="relative">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-16 lg:max-w-none lg:mx-0 lg:px-0 mt-16">
              <div>
                <div class="uppercase tracking-widest text-sm font-bold text-brand-purple">
                  Reduce Voluntary Churn
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-bold text-brand-black">
                    Deploy unlimited, personalized, A/B-tested cancel flows at scale.
                  </h2>
                  <dl class="mt-6 max-w-xl space-y-8 text-base leading-7 text-brand-brown lg:max-w-none">
                    <div class="relative pl-9">
                      <dt class="inline font-semibold text-brand-black">
                        <img class="absolute left-1 top-1 h-5 w-5" src="/images/brand/nav-check.svg" />
                        With Churnkey &mdash;
                      </dt>
                      {{ ' ' }}
                      <dd class="inline">you can create dynamic cancellation experiences without any code changes. Segment your best, worst, and every customer in between. All with bespoke flows, offers, and copy, pushed live with one click. That's why our flows have the highest save rates in the business.</dd>
                    </div>
                  </dl>
                  <dl class="mt-6 max-w-xl space-y-8 text-base leading-7 text-brand-brown lg:max-w-none">
                    <div class="relative pl-9">
                      <dt class="inline font-semibold text-brand-black">
                        <img class="absolute left-1 top-1 h-5 w-5" src="/images/brand/nav-x.svg" />
                        With ProfitWell &mdash;
                      </dt>
                      {{ ' ' }}
                      <dd class="inline">send everyone through the same static flow, using outdated practices. Want to make a change? Contact support. Wait. Repeat.</dd>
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
                  src="/images/samples/features/cancel-flows/feature-1.svg"
                  alt="Benefit from Decades of Research"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="mt-16">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-32 lg:max-w-none lg:mx-0 lg:px-0 lg:col-start-2">
              <div>
                <div class="uppercase tracking-widest text-sm font-bold text-brand-purple">
                  Recover Failed Payments
                </div>
                <div class="mt-6">
                    <h2 class="text-3xl font-bold text-brand-black">
                    Turn on the next generation of payment recovery in one sitting.
                  </h2>
                  <dl class="mt-6 max-w-xl space-y-8 text-base leading-7 text-brand-brown lg:max-w-none">
                    <div class="relative pl-9">
                      <dt class="inline font-semibold text-brand-black">
                        <img class="absolute left-1 top-1 h-5 w-5" src="/images/brand/nav-check.svg" />
                        With Churnkey &mdash;
                      </dt>
                      {{ ' ' }}
                      <dd class="inline">you'll leverage our machine learning models, powerful Precision Retries, innovative Dunning Offers, segmented campaigns, one-click card update flows, and in-app Pay Wall to deploy a 360°, white-labeled dunning solution that's seeing recovery rates at nearly 90%.</dd>
                    </div>
                  </dl>
                  <dl class="mt-6 max-w-xl space-y-8 text-base leading-7 text-brand-brown lg:max-w-none">
                    <div class="relative pl-9">
                      <dt class="inline font-semibold text-brand-black">
                        <img class="absolute left-1 top-1 h-5 w-5" src="/images/brand/nav-x.svg" />
                        With ProfitWell &mdash;
                      </dt>
                      {{ ' ' }}
                      <dd class="inline">send everyone through the same static flow, using outdated practices. Want to make a change? Contact support. Wait. Repeat.</dd>
                    </div>
                  </dl>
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
                  src="/images/samples/features/cancel-flows/feature-2.svg"
                  alt="Personalization At Scale"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="relative">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24 pt-16">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-16 lg:max-w-none lg:mx-0 lg:px-0">
              <div>
                <div class="uppercase tracking-widest text-sm font-bold text-brand-purple">
                  Get Closer to Your Customers
                </div>
                <div class="mt-6">
                    <h2 class="text-3xl font-bold text-brand-black">
                    Achieve the unthinkable: offer positive cancellation experiences for everyone
                  </h2>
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
                  src="/images/samples/features/cancel-flows/feature-3.svg"
                  alt="Customer Base Equilibrium"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="mt-16">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-32 lg:max-w-none lg:mx-0 lg:px-0 lg:col-start-2">
              <div>
                <div class="uppercase tracking-widest text-sm font-bold text-brand-purple">
                  Active Churn Reduction in a Passive World
                </div>
                <div class="mt-6">
                    <h2 class="text-3xl font-bold text-brand-black">
                    Achieve the unthinkable: offer positive cancellation experiences for everyone
                  </h2>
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
                  src="/images/samples/features/cancel-flows/feature-4.svg"
                  alt="Active Churn Reduction in a Passive World"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="relative">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24 pt-16">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-16 lg:max-w-none lg:mx-0 lg:px-0">
              <div>
                <div class="uppercase tracking-widest text-sm font-bold text-brand-purple">
                  Wired into Insights AI
                </div>
                <div class="mt-6">
                    <h2 class="text-3xl font-bold text-brand-black">
                    Achieve the unthinkable: offer positive cancellation experiences for everyone
                  </h2>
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
                  src="/images/samples/features/cancel-flows/feature-5-alt.svg"
                  alt="Wired into Insights AI"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="mt-16">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-32 lg:max-w-none lg:mx-0 lg:px-0 lg:col-start-2">
              <div>
                <div class="uppercase tracking-widest text-sm font-bold text-brand-purple">
                  Anti-Gamification Built In
                </div>
                <div class="mt-6">
                    <h2 class="text-3xl font-bold text-brand-black">
                    Achieve the unthinkable: offer positive cancellation experiences for everyone
                  </h2>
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
            <div class="mt-8 mb-16 lg:mt-0 lg:col-start-1">
              <div class="pr-4 -ml-48 sm:pr-6 md:-ml-16 lg:px-0 lg:m-0 lg:relative lg:h-full">
                <nuxt-img
                  loading="lazy"
                  placeholder
                  class="w-full lg:absolute lg:right-0 lg:h-full lg:w-auto lg:max-w-none"
                  src="/images/samples/features/cancel-flows/games.png"
                  alt="Anti-Gamification"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="relative">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24 pt-16">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-16 lg:max-w-none lg:mx-0 lg:px-0">
              <div>
                <div class="uppercase tracking-widest text-sm font-bold text-brand-purple">
                  Extend Free Trials Automatically 
                </div>
                <div class="mt-6">
                    <h2 class="text-3xl font-bold text-brand-black">
                    Achieve the unthinkable: offer positive cancellation experiences for everyone
                  </h2>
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
                  src="/images/samples/features/cancel-flows/feature-7.png"
                  alt="Wired into Insights AI"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="mt-16">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-32 lg:max-w-none lg:mx-0 lg:px-0 lg:col-start-2">
              <div>
                <div class="uppercase tracking-widest text-sm font-bold text-brand-purple">
                  Pause Wall
                </div>
                <div class="mt-6">
                    <h2 class="text-3xl font-bold text-brand-black">
                    Achieve the unthinkable: offer positive cancellation experiences for everyone
                  </h2>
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
                  src="/images/samples/features/cancel-flows/feature-8.svg"
                  alt="Pause Wall"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>

    <!-- Feature Matrix-->
    <FeatureGrid />


    <div class="container max-w-screen-xl mt-24 mb-16 lg:px-36 text-center">
      <p class="text-3xl md:text-4xl font-semibold mb-12">
        We lower churn better than any product in the industry...
      </p>

      <Features />
    </div>
</section>


  
      <div class="pt-16 md:pt-0">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="max-w-4xl mx-auto text-center">
            <h2 class="text-2xl font-bold text-brand-black sm:text-3xl">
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
    image: 'https://churnkey.co/img/og-image-22.jpg',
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
  