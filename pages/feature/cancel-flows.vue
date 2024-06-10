<template>
  <div>
    <div class="relative">
      <!-- Hero -->
      <section class="relative pt-10 mb-14">
        <div class="mx-auto max-w-screen-2xl w-full pt-0 pb-0 lg:pb-8 text-center lg:text-left lg:flex">
          <div class="xl:w-1/2 lg:w-3/5 xl:pl-16 px-8 md:px-12 xl:pt-12">
            <h1 class="text-md font-semibold text-brand-red">
              <nuxt-img
                loading="lazy"
                placeholder
                class="w-5 align-middle mr-2 -mt-1 inline"
                src="/images/samples/features/cancel-flows/sub-brand.svg"
              />
              Cancellation Flows
            </h1>
            <h2 class="text-4xl md:text-5xl font-semibold text-brand-black my-5 leading-tight">
              Are your subscription cancellations getting out of control?
            </h2>
            <h2 class="mt-4 pb-8 text-2xl font-medium text-brand-brown max-w-screen-lg mx-auto">
              Lower your cancellations, make customers happier, drive more revenue. Use the best
              cancel flow in the business and reduce active churn up to 51%.
            </h2>
            <div class="sm:flex sm:justify-center lg:justify-start">
              <div class="rounded-md shadow">
                <a
                  href="/pricing/"
                  class="cursor-pointer w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-semibold rounded-md text-white bg-brand-blue hover:bg-brand-blue-700 md:py-4 md:text-lg md:px-10"
                >
                  Lower Your Churn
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
                    Reduce cancellations up to 54%
                  </div>
                  <div class="mt-2">
                    <span class="text-brand-green">
                      <font-awesome-icon :icon="['fas', 'check']" class="mr-2" />
                    </span>
                    Effortlessly increase customer loyalty
                  </div>
                  <div class="mt-2">
                    <span class="text-brand-green">
                      <font-awesome-icon :icon="['fas', 'check']" class="mr-2" />
                    </span>
                    Extend LTV every month
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="pl-0 lg:pl-4 xl:w-1/2 lg:w-2/5 sm:pl-6 xl:px-0 xl:m-0 lg:relative">
            <nuxt-img
              loading="lazy"
              placeholder
              class="hidden xl:inline xl:absolute xl:-top-32 xl:w-[48rem]"
              src="/images/samples/features/cancel-flows/xl-cancel-hero.svg"
              alt="Cancel Flow"
            />
            <nuxt-img
              loading="lazy"
              placeholder
              class="hidden xl:hidden lg:inline lg:absolute lg:w-[760px] lg:right-2 lg:top-0"
              src="/images/samples/features/cancel-flows/lg-cancel-hero.png"
              alt="Cancel Flow"
            />
            <nuxt-img
              loading="lazy"
              placeholder
              class="inline-block lg:hidden w-full mx-auto"
              src="/images/samples/features/cancel-flows/sm-cancel-hero.svg"
              alt="Cancel Flow"
            />
          </div>
        </div>
      </section>
    </div>


    <!-- Testimonial -->
    <section class="">
      <Testimonial image="/images/people/brian-headshot.png">
        Churnkey keeps our customers around longer and takes care of those difficult situations that could make them unhappy. They make it easy to improve retention across the board.

        <template v-slot:author>
          Brian Dean
        </template>
        <template v-slot:title>
          CEO, Exploding Topics
        </template>
      </Testimonial>
    </section>


    <!-- Problem -->
    <main class="lg:relative bg-[#FCF7F3] max-w-6xl mx-auto py-20 md:rounded-3xl mt-12 mb-12">
      <section>
        <div class="container max-w-screen-xl lg:px-20">
          <nuxt-img placeholder class="mb-10 w-16 inline-block -mt-36" src="/images/samples/logo-badge.svg" alt="No Churn" />
          <h2 class="text-3xl md:text-4xl font-semibold text-brand-black mb-6">
            In less than an hour, your <span class="text-brand-green">customer-obsessed team</span> can turn your cancel
          button into a customer-centric, user-friendly retention engine.
          </h2>
          <p class="text-xl md:text-3xl font-medium text-brand-brown">
            Cancel buttons are blunt instruments.
          <span class="text-brand-black font-semibold">And they're capping your subscription business' revenue</span>. Why suppress
          your long-term growth when you have Churnkey? Every cancellation attempt is
          <span class="text-brand-black font-semibold">an opportunity to craft a better relationship with your customer</span>. When you
          do that, you'll build a bigger subscription business.
          </p>
        </div>
      </section>
    </main>

    <!-- Images Section -->
    <div class="mt-16">
      <div class="-my-4 flex justify-center gap-5 overflow-hidden py-4 sm:gap-8">
        <!-- 
        <div class="relative aspect-[9/10] w-44 flex-none overflow-hidden rounded-xl bg-zinc-100 dark:bg-zinc-800 sm:w-72 sm:rounded-2xl rotate-2">
          <img class="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        </div>
        -->
        <div class="relative w-96 flex-none -rotate-2">
          <img 
          src="/images/samples/features/cancel-flows/flow-2.png"
          class="w-[440px]" 
          loading="lazy" 
          />        
        </div>
        <div class="relative flex-none rotate-2">
          <img 
          src="/images/samples/features/cancel-flows/flow-1.png"
          class="w-[440px]" 
          loading="lazy" 
          />
        </div>
        <div class="relative flex-none rotate-2">
          <img 
          src="/images/samples/features/cancel-flows/flow-3.png"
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
      <div class="relative bg-white pb-16 overflow-hidden">
        <div class="mt-16">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-32 lg:max-w-none lg:mx-0 lg:px-0 lg:col-start-2">
              <div>
                <div class="uppercase tracking-widest text-sm font-semibold text-brand-purple">
                  Boost Revenue 
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-semibold text-brand-black">
                    This is the easiest thing you can do to increase subscription revenue today
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    You could have saved dozens or even hundreds of customers in the time it took you to read this far.
                    We exist to make your subscription business more money while making customers happier. And we know
                    it works. On average, our customers extend LTV by over 26%. So if you want to run a healthier
                    subscription business, let’s begin. We're already protecting over $2 billion in ARR.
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
                  src="/images/samples/features/cancel-flows/feature-6.svg"
                  alt="Boost Revenue Every Month"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="relative">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-16 lg:max-w-none lg:mx-0 lg:px-0 mt-16">
              <div>
                <div class="uppercase tracking-widest text-sm font-semibold text-brand-purple">
                  Benefit from Decades of Research
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-semibold text-brand-black">
                    Achieve the unthinkable: offer positive cancellation experiences for everyone
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    When you deploy cancellation flows, both your customers and your company benefit from what we've learned
                    from the best and the worst — from massive tech companies to shady subscription call centers. We've
                    distilled only the most user-friendly, customer-centric practices to guide your business into retention nirvana. We
                    exist to make your customers happier while increasing your top line.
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
                <div class="uppercase tracking-widest text-sm font-semibold text-brand-purple">
                  Personalization At Scale
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-semibold text-brand-black">
                    Every cancellation is different — speak to every individual via automated personalization
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    By automatically identifying what makes each customer unique, Churnkey helps you recognize and even
                    empathize with every possible situation and respond accordingly. We'll help you assemble your
                    business' <a href="/feature/customer-segmentation">most meaningful variables</a> and build flows around them.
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
                <div class="uppercase tracking-widest text-sm font-semibold text-brand-purple">
                  Get Closer to Your Customers
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-semibold text-brand-black">
                    Discover what customers value most and least about your product, then deliver what keeps them
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    Targeted offers, plan pauses, plan switches, and a host of other
                    <a href="/feature/dynamic-offers">intelligent discounts</a>. You need a wide array of tools at your disposal to deliver the right offer to
                    the right person at the right time. We make it easy to respond quickly to the needs of your customer
                    base. Track, edit, and <a href="/feature/no-code-editor">deploy new offers</a> without asking anyone's permission.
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
                <div class="uppercase tracking-widest text-sm font-semibold text-brand-purple">
                  Active Churn Reduction in a Passive World
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-semibold text-brand-black">
                    Cancel flows so effective, your failed payment recoveries deserve them
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    Your personalized flows don't just empower your cancel button. When you use Churnkey <a href="/feature/dunning">Failed Payment Recovery</a>, you'll deploy the power of your intelligent cancel flows for last-ditch
                    offers, payment method updates, and more.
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
                <div class="uppercase tracking-widest text-sm font-semibold text-brand-purple">
                  Wired into Insights AI
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-semibold text-brand-black">
                    You don't learn anything if you don't measure it
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    Our <a href="/feature/customer-insights-ai">feedback analysis AI</a> is always working on your behalf so you can sift through the raw data we
                    gather at the point of cancellation. In addition to live survey results and cancel flow session
                    recordings, there's no better way to understand why customers leave, what offers could use tuning,
                    and what you need to do to improve your product.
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
                <div class="uppercase tracking-widest text-sm font-semibold text-brand-purple">
                  Anti-Gamification Built In
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-semibold text-brand-black">
                    When it comes to cancellation offers, your peace of mind is guaranteed
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    While extremely rare, some customers might try to game the system and take advantage of your cancel flow offers. Not with Churnkey. With built-in cooldown periods, you can require customers to wait a number of months before taking another discount.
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
                <div class="uppercase tracking-widest text-sm font-semibold text-brand-purple">
                  Extend Free Trials Automatically 
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-semibold text-brand-black">
                    Accelerate free-to-paid trial conversions with automatic Trial Extensions 
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    When you use Churnkey's Trial Extensions within our personalized Cancel Flows, you'll get valuable customer feedback while gaining more time to make an impression. Retain a greater number of trialing customers while discovering more effective trial durations. And in the meantime, you'll buy more time to make your customers happier.
                    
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
                <div class="uppercase tracking-widest text-sm font-semibold text-brand-purple">
                  Pause Wall
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-semibold text-brand-black">
                    Recognize paused accounts and gently block feature access without any dev time
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    When paused customers return to your app, remind them that they've paused while blocking feature access. Churnkey's Pause Wall provides an easy way for customers to reactivate paused subscriptions. 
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
                  src="/images/samples/features/cancel-flows/feature-8.svg"
                  alt="Pause Wall"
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
                  Build with AI
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-semibold text-brand-black">
                    Cancel flows, done for you: just let our AI write and rewrite your flows
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    Generate cancel flow steps, copy, and offers with a simple prompt via our AI. Control tone, offer assertiveness, and so much more. Just click "Build with AI" and everything is done for you. You can even re-work existing flows to maximize performance or get you past that blinking cursor and blank text form.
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
            <div class="mt-16 mb-16 lg:mt-0">
              <div class="pl-4 -mr-48 sm:pl-6 md:-mr-16 lg:px-0 lg:m-0 lg:relative lg:h-full">
                <nuxt-img
                  loading="lazy"
                  placeholder
                  class="w-full lg:absolute lg:left-0 lg:h-full lg:w-auto lg:max-w-none"
                  src="/images/samples/features/cancel-flows/build-with-ai.jpg"
                  alt="Wired into Insights AI"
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
  title: `Cancel Flows That Lower Churn Automatically | Churnkey`,
  description: 'Get the best cancel flow in the business and reduce cancellations up to 54%.',
  image: 'https://churnkey.co/img/og-image-22.jpg',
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
