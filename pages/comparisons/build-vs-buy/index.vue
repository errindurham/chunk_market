<template>
  <section>
    <main class="lg:relative bg-white border-2 border-brand-sand max-w-7xl mx-auto xl:rounded-3xl lg:mt-12">
      <div class="mx-auto max-w-7xl w-full pt-12 pb-12 text-center lg:py-16 lg:text-left">
        <div class="px-8 lg:px-14 lg:w-3/5">
          <div class="mb-4">
            <span class="inline-block items-center text-md font-semibold text-brand-purple space-x-1">
              A Modern Retention Automation Platform
            </span>
          </div>
          <h1 class="text-4xl md:text-5xl font-semibold text-brand-black leading-snug md:leading-normal">
            <span class="text-brand-green text-highlight">Build vs. buy:</span>
            what's best for you?
          </h1>
          <p class="mt-12 max-w-md mx-auto text-xl lg:text-2xl text-brand-brown md:mt-5 md:max-w-4xl leading-relaxed">
            <span class="font-medium text-brand-black"
              >Struggling with high churn rates and considering building your own solution? Before committing to a
              resource-draining project, ask yourself: What if you could have the smartest cancellation flow system up
              and running in hours?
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
                  14-day free trial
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

    <!-- Review
    <div class="container max-w-screen-xl mt-20 -mb-16 lg:-mb-28 text-center">
      <p class="text-2xl md:text-2xl text-brand-black font-semibold uppercase tracking-widest">
        Here's a real, recent "build vs. buy" scenario...
      </p>
    </div>
     -->

    <!-- Testimonial 
    <section class="mt-0">
      <Testimonial image="/images/people/avatar-placeholder.png">
        Building our own cancellation flow seemed like a good idea at first. However, it quickly turned into a
        nightmare. The project dragged on for months, and we still weren't happy with the results. Switching to Churnkey
        was a game-changer. The setup was seamless, and our retention rates improved almost instantly. The insights and
        personalization Churnkey offers are unparalleled. It's almost like having an entire team of experts working
        around the clock for you.

        <template v-slot:author>
          TBC
        </template>
        <template v-slot:title>
          Churnkey Customer
        </template>
      </Testimonial>
    </section>
    -->
    <!-- Problem -->
    <main class="lg:relative bg-[#FCF7F3] max-w-6xl mx-auto pt-20 pb-10 md:rounded-3xl mt-20 mb-20">
      <section>
        <div class="container max-w-screen-xl mb-10 lg:px-20">
          <nuxt-img
            placeholder
            class="mb-10 w-16 inline-block -mt-36"
            src="/images/samples/logo-badge.svg"
            alt="No Churn"
          />
          <h2 class="text-3xl md:text-4xl font-semibold text-brand-black mb-6">
            We admire those who choose to build. But buying might be a smarter move.
          </h2>
          <p class="text-xl md:text-2xl font-medium text-brand-brown mb-6">
            Building your own solution might seem appealing&mdash;it offers customization and comes <span class="text-brand-black font-semibold">disguised as a quick-win, cheap project</span>.
            After all, setting up a basic "cancel" button is easy.
          </p>
          <p class="text-xl md:text-2xl font-medium text-brand-brown mb-6">
            But creating a comprehensive cancellation flow that allows for continuous improvement and feedback
            analysis at scale is challenging. Metrics can become inconsistent, improvements are slow, and maintaining a dedicated
            engineering team is costly. Even making small changes often <span class="text-brand-black font-semibold">pulls engineers away from core projects</span>.
          </p>
          <p class="text-xl md:text-2xl font-medium text-brand-brown">
            Decades ago, building was the only option when off-the-shelf solutions didn't exist. Today, buying a
            solution like <span class="text-brand-black font-semibold">Churnkey provides immediate, expertly-crafted features proven to optimize retention</span>. If
            you're content with a simple system which may or may not retain more users, building might be for you. But
            if you care about improving churn in the best possible way, then Churnkey is the way forward.
          </p>
        </div>
      </section>
    </main>

    <!-- Transition & Overview -->
    <div class="container max-w-screen-xl mt-20 md:visible text-center">
      <h2 class="md:text-5xl text-3xl font-semibold text-center text-brand-black">
        Churnkey gets
        <span class="text-brand-green">materially better outcomes</span>
        than custom-built solutions that may fall short.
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
                Our average save rates are nearly 2x that of custom-built solutions. Lower cancellations automatically
                while making customers happier and driving more revenue. Don't you deserve the best cancellation flow in
                the business?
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
                Our average recovery rates are above 64%, while custom solutions often fall short. We've seen numbers as
                high as 89%. Get paid before it's too late, without having to become a payment recovery expert.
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
                We take pride in handling every delicate customer touchpoint—failed payments, cancellations,
                subscription pauses, win-back campaigns—with the utmost respect and care. That means that your customers
                will be more likely to return again and again.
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
                segmentation: cancellation reason, Customer Health score, sentiment, and more capabilities that custom
                solutions can't match.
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

    <div class="bg-white py-24">
      <div class="container max-w-screen-xl mt-12 md:visible text-center">
        <div class="mx-auto lg:text-center">
          <h2 class="md:text-5xl text-3xl font-semibold text-center text-brand-black">
            The top reasons teams
            <span class="text-brand-green">choose Churnkey over reinventing the wheel.</span>
          </h2>
          <p class="mt-6 text-2xl text-brand-brown font-medium">
            Don't box yourself into the complexities of building and maintaining custom solutions. Let Churnkey handle
            your retention, so you can get back to building your product and growing revenue.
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
                Implementation is quick
              </dt>
              <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
                <p class="flex-auto">
                  Setting up Churnkey is fast and seamless, allowing you to go live in hours rather than months.
                  Building a custom solution takes significant time and resources, delaying your ability to address
                  churn effectively.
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
                Design that works
              </dt>
              <dd class="mt-1 flex flex-auto flex-col text-base leading-7 text-brand-brown">
                <p class="flex-auto">
                  Churnkey offers a finely-tuned product designed to reduce churn. Building your own solution might
                  offer customization, but it often lacks the depth of knowledge and proven strategies that Churnkey
                  provides.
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
                  Get immediate, accurate insights with Churnkey's advanced reporting tools. Custom-built systems often
                  suffer from inconsistent metrics and delayed updates, making it harder to make informed decisions.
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
                  No unrealistic fixed pricing schemes. We work with you on pricing, always.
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
                  Benefit from regular updates with Churnkey. Custom solutions require constant maintenance and
                  development resources to stay current, which can strain your team.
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
                  Response times, thoughtfulness, and thoroughness are staples of our culture. With a custom-built
                  solution, support is often limited to your internal resources, which may not be specialized in
                  retention.
                </p>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>

    <!--  Alternating TUI -->
    <template v-for="(feature, featIdx) in features">
      <div class="relative bg-white pt-16 overflow-hidden" :key="feature.title">
        <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
          <div
            :class="[
              featIdx % 2 !== 0 ? 'lg:col-start-2' : '',
              'px-4 max-w-xl mx-auto sm:px-6 lg:py-32 lg:max-w-none lg:mx-0 lg:px-0',
            ]"
          >
            <div>
              <div class="uppercase tracking-widest text-sm font-semibold text-brand-purple">
                {{ feature.eyebrow }}
              </div>
              <div class="mt-6">
                <h2 class="text-3xl font-semibold text-brand-black">
                  {{ feature.title }}
                </h2>
                <dl class="mt-6 max-w-xl space-y-8 text-base leading-7 text-brand-brown lg:max-w-none">
                  <div class="relative pl-9">
                    <dt class="inline font-semibold text-brand-black">
                      <img class="absolute left-1 top-1 h-5 w-5" src="/images/brand/nav-check.svg" />
                      With Churnkey &mdash;
                    </dt>
                    {{ ' ' }}
                    <dd class="inline">
                      {{ feature.positiveDescription }}
                    </dd>
                  </div>
                </dl>
                <dl class="mt-6 max-w-xl space-y-8 text-base leading-7 text-brand-brown lg:max-w-none">
                  <div class="relative pl-9">
                    <dt class="inline font-semibold text-brand-black">
                      <img class="absolute left-1 top-1 h-5 w-5" src="/images/brand/nav-x.svg" />
                      Custom Built Solution &mdash;
                    </dt>
                    {{ ' ' }}
                    <dd class="inline">
                      {{ feature.negativeDescription }}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
          <div :class="[featIdx % 2 !== 0 ? 'lg:col-start-1' : '', 'mt-12 sm:mt-16 lg:mt-0']">
            <div
              :class="[
                featIdx % 2 !== 0 ? 'pr-4 -ml-48 sm:pr-6 md:-ml-16' : 'pl-4 -mr-48 sm:pl-6 md:-mr-16',
                'lg:px-0 lg:m-0 lg:relative lg:h-full',
              ]"
            >
              <nuxt-img
                loading="lazy"
                placeholder
                :class="[
                  featIdx % 2 !== 0 ? 'lg:right-0' : 'lg:left-0',
                  'w-full lg:absolute lg:h-full lg:w-auto lg:max-w-none',
                ]"
                :src="feature.imagePath"
                :alt="feature.imageAlt"
              />
            </div>
          </div>
        </div>
      </div>
    </template>

    <!-- Feature Matrix-->
    <FeatureGrid />

    <div class="container max-w-screen-xl lg:px-36 text-center pt-16">
      <p class="text-3xl md:text-4xl font-semibold mb-12">
        We lower churn better than any product in the industry...
      </p>

      <Features />
    </div>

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
  title: `Build vs. Buy: Why Churnkey is the Best Alternative`,
  description: `Compare two of the top-rated retention automation platforms, Churnkey and ProfitWell, to help you decide which retention platform is right for your business.`,
  image: 'https://churnkey.co/img/og-image-22.jpg',
};

const features = [
  {
    eyebrow: 'Personalize Every Touchpoint',
    title: 'Leverage our platform to create insanely-targeted flows.',
    positiveDescription:
      "mix and match Cancel Flow responses, Customer Health scores, sentiment, risk level, and all the metadata you can ever imagine to create the most targeted cancel flows in the industry. That's why our customers reduce active churn up to 54%.",
    negativeDescription:
      'offers limited personalization options and often requires significant development effort to implement even basic customizations.',
    imagePath: '/images/samples/features/reactivations/feature-1.jpg',
    imageAlt: 'Churnkey Reactivations',
  },
  {
    eyebrow: 'Ship Product Faster',
    title: 'Engineers enjoy building, not maintaining.',
    positiveDescription:
      'discover what customers value most about your product and deliver targeted offers, plan pauses, and intelligent discounts. Easily track, edit, and deploy new offers without any hassle.',
    negativeDescription:
      'typically lacks the tools for deep customer insights and requires manual adjustments, making it harder to respond quickly to customer needs.',
    imagePath: '/images/samples/features/cancel-flows/feature-5-alt.svg',
    imageAlt: 'Engineers enjoy building, not maintaining',
  },
  {
    eyebrow: 'Reduce Voluntary Churn',
    title: ' Deploy unlimited, personalized, A/B-tested cancel flows at scale.',
    positiveDescription:
      "create dynamic cancellation experiences without any code changes. Segment your best, worst, and every customer in between. All with bespoke flows, offers, and copy, pushed live with one click. That's why our flows have the highest save rates in the business.",
    negativeDescription:
      'send everyone through the same static flow, using outdated practices. Want to make a change? Ask Developers. Wait. Repeat.',
    imagePath: '/images/samples/features/cancel-flows/feature-3.svg',
    imageAlt: 'Personalized Cancel Flows',
  },
  {
    eyebrow: 'Make Better Product Decisions',
    title: 'Make sense of all of your feedback—qualitative and quantitative—with our Insights AI.',
    positiveDescription:
      'utilize our AI to analyze feedback and understand customer behavior. Get real-time insights from live surveys and session recordings to continuously improve your product.',
    negativeDescription:
      'requires substantial resources to develop and maintain analytics tools, often leading to delayed insights and missed opportunities.',
    imagePath: '/images/samples/features/insights-ai/feature-1.png',
    imageAlt: 'Make Better Product Decisions',
  },
  {
    eyebrow: 'Peace-of-Mind Generosity',
    title: 'Armed with anti-gamification rules to ensure fair use.',
    positiveDescription:
      'for high-volume businesses, some customers might try to game the system and take advantage of your Cancel Flow offers. Not with Churnkey. With built-in cooldown periods, you can require customers to wait a number of months before taking another discount.',
    negativeDescription:
      'lacks advanced anti-gamification features, making it easier for customers to exploit offers repeatedly.',
    imagePath: '/images/samples/features/cancel-flows/games.png',
    imageAlt: 'Anti-gamification rules to ensure fair use',
  },
  {
    eyebrow: 'Built on Industry-wide Research',
    title: 'Benefit from decades of research to offer great cancellation experiences.',
    positiveDescription:
      'achieve the unthinkable by offering positive cancellation experiences for everyone. Benefit from our extensive research and user-friendly, customer-centric practices distilled from years of experience.',
    negativeDescription:
      'lacks the depth of industry-wide research and often relies on trial and error, which can be costly and time-consuming.',
    imagePath: '/images/samples/features/reactivations/feature-3.jpg',
    imageAlt: 'Benefit from decades of research',
  },
  {
    eyebrow: 'Personalized Cancel Flows',
    title: 'Accelerate free-to-paid conversions with automatic trial extensions.',
    positiveDescription:
      'Accelerate free-to-paid trial conversions by automatically extending trials within personalized cancel flows. Gain valuable feedback and increase the likelihood of conversion.',
    negativeDescription:
      'Requires manual intervention and lacks the automation needed to effectively manage and optimize trial extensions.',
    imagePath: '/images/samples/features/cancel-flows/feature-1-flow-test.svg',
    imageAlt: '',
  },
  {
    eyebrow: 'Effortless Feature Gating',
    title: 'Manage paused account access without any development time.',
    positiveDescription:
      'seamlessly manage paused accounts and block feature access gently without any development time. Remind paused customers and facilitate their reactivation effortlessly.',
    negativeDescription:
      'managing paused accounts typically requires significant development effort and manual processes.',
    imagePath: '/images/samples/features/cancel-flows/feature-8.svg',
    imageAlt: '',
  },
];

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
      features,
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
