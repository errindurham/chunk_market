<template>
  <div>
    <main class="lg:relative bg-[#FCF7F3] max-w-7xl mx-auto rounded-3xl mt-12">
      <div class="mx-auto max-w-7xl w-full pt-20 pb-20 text-center lg:py-24 lg:text-left">
        <div class="px-12 lg:w-3/5">
          <h1 class="text-4xl font-semibold text-brand-black sm:text-5xl md:text-6xl lg:text-5xl leading-normal">
            <span class="block xl:inline"
              >You focus on product and growth.
              {{ ' ' }}
              <span class="block text-brand-purple xl:inline"> We'll handle retention for you.</span>
            </span>
          </h1>
          <p class="mt-3 max-w-md mx-auto text-lg text-brand-brown sm:text-xl md:mt-5 md:max-w-3xl">
            Use Churnkey to supercharge every part of customer retention and optimize your company’s growth:
            personalized cancel flows that keep subscribers, recovering failed payments, and informing customer-driven
            product development.
          </p>
          <div class="mt-10 sm:flex sm:justify-center lg:justify-start">
            <div class="rounded-md shadow">
              <a href="https://app.churnkey.co/register" class="pointer w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-semibold rounded-md text-white bg-brand-blue hover:bg-brand-blue-700 md:py-4 md:text-lg md:px-10"> Reduce Churn Now
                <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs"/>
                </span>
</a>
            </div>
            <div class="mt-3 rounded-md shadow sm:mt-0 sm:ml-3">
              <a @click="scheduleCall" class="pointer w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-semibold rounded-md text-indigo-600 bg-white hover:bg-gray-50 md:py-4 md:text-lg md:px-10"> Talk With Us                   <span class="animate-arrow"><font-awesome-icon :icon="['fas', 'arrow-right']" size="xs"/></span>
 </a>
            </div>
          </div>
        </div>
      </div>
      <div
        class="relative w-full lg:absolute lg:inset-y-0 lg:right-0 lg:w-2/5 lg:h-full bg-cover bg-center bg-color-[#FCF7F3] bg-[url('~/assets/images/samples/new-index-hero-bg.svg')] border-l-2 border-brand-sand align-middle pt-24 pl-10"
      >
        <div class="align-middle pt-">
          <dl class="mt-10 space-y-10">
            <div class="relative">
              <h2 class="text-brand-black font-semibold text-2xl mb-6">Our customers have...</h2>
              <dt class="align-middle">
                <div
                  class="absolute flex items-center justify-center h-10 w-10 rounded-full bg-brand-green text-white"
                ></div>
                <p class="ml-14 text-lg leading-6 font-medium text-brand-brown pt-2">
                  Lowered cancellations by up to 42%
                </p>
              </dt>
            </div>
          </dl>
          <dl class="mt-10 space-y-10">
            <div class="relative">
              <dt>
                <div
                  class="absolute flex items-center justify-center h-10 w-10 rounded-full bg-brand-yellow text-white"
                ></div>
                <p class="ml-14 text-lg leading-6 font-medium text-brand-brown pt-2">
                  Recovered 68% of failed payments
                </p>
              </dt>
            </div>
          </dl>
          <dl class="mt-10 space-y-10">
            <div class="relative">
              <dt>
                <div
                  class="absolute flex items-center justify-center h-10 w-10 rounded-full bg-brand-purple text-white"
                ></div>
                <p class="ml-14 text-lg leading-6 font-medium text-brand-brown pt-2">
                  Saved thousands on retention programs
                </p>
              </dt>
            </div>
          </dl>
          <dl class="mt-10 space-y-10">
            <div class="relative">
              <dt>
                <div
                  class="absolute flex items-center justify-center h-10 w-10 rounded-full bg-brand-blue text-white"
                ></div>
                <p class="ml-14 text-lg leading-6 font-medium text-brand-brown pt-2">Increased customer LTV by 28%</p>
              </dt>
            </div>
          </dl>
          <dl class="mt-10 space-y-10">
            <div class="relative">
              <dt>
                <div
                  class="absolute flex items-center justify-center h-10 w-10 rounded-full  bg-brand-red text-white"
                ></div>
                <p class="ml-14 text-lg leading-6 font-medium text-brand-brown pt-2">Boosted MRR by 14%</p>
              </dt>
            </div>
          </dl>
        </div>
      </div>
    </main>

    <!-- Logocloud -->
    <div class="container max-w-screen-xl mt-6 md:mt-20 md:visible sm:invisible text-center">
      <p class="text-2xl md:text-2xl text-brand-black font-bold uppercase tracking-widest">
        Automating retention for these <span class="text-brand-green">customer-obsessed teams</span>
      </p>
    </div>

    <template>
      <div class="bg-white">
        <div class="max-w-screen-xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-2 gap-8 md:grid-cols-6 lg:grid-cols-5">
            <div class="col-span-1 flex justify-center md:col-span-2 lg:col-span-1">
              <nuxt-img placeholder class="h-8" src="/images/logocloud/savvycal.svg" alt="SavvyCal" />
            </div>
            <div class="col-span-1 flex justify-center md:col-span-2 lg:col-span-1">
              <nuxt-img placeholder class="h-8" src="/images/logocloud/copy.ai.svg" alt="Copy.ai" />
            </div>
            <div class="col-span-1 flex justify-center md:col-span-2 lg:col-span-1">
              <nuxt-img placeholder class="h-8" src="/images/logocloud/hypefury.png" alt="Hypefury" />
            </div>
            <div class="col-span-1 flex justify-center md:col-span-3 lg:col-span-1">
              <nuxt-img placeholder class="h-8" src="/images/logocloud/simplepoll.svg" alt="Simple Poll" />
            </div>
            <div class="col-span-2 flex justify-center md:col-span-3 lg:col-span-1">
              <nuxt-img placeholder class="h-8" src="/images/logocloud/roadtrippers.svg" alt="Roadtrippers" />
            </div>
          </div>
        </div>
      </div>
    </template>

    <!-- Preamble -->
  <template>
    <div class="bg-white">
      <div class="max-w-7xl mx-auto pt-16 px-4 sm:px-6 lg:px-8">
        <div class="bg-brand-black rounded-3xl overflow-hidden lg:grid lg:grid-cols-2 lg:gap-4">
          <div class="pt-10 pb-12 px-6 sm:pt-16 sm:px-16 lg:py-16 lg:pr-0 xl:py-20 xl:px-20">
            <div class="lg:self-center">
              <h2 class="text-3xl font-extrabold text-white sm:text-4xl">
                <span class="block">"So, where are we with churn?"</span>
              </h2>
              <p class="mt-4 text-lg leading-6 text-indigo-200">Sometimes it feels like the key to improving retention is locked inside a black box. You spend so much time — work with so many departments — sometimes it feels like nobody truly understands retention. So it’s left as a nebulous priority with no clear owner.</p>
            </div>
          </div>
          <div class="-mt-6 aspect-w-5 aspect-h-3 md:aspect-w-2 md:aspect-h-1">
            <img class="transform translate-x-6 translate-y-6 rounded-md object-cover object-left-top sm:translate-x-16 lg:translate-y-20" src="https://tailwindui.com/img/component-images/full-width-with-sidebar.jpg" alt="App screenshot" />
          </div>
        </div>
      </div>
    </div>
  </template>

  <template>
    <div class="bg-white">
      <div class="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div class="bg-white rounded-3xl overflow-hidden lg:grid lg:grid-cols-2 lg:gap-4 border-4 border-brand-yellow">
          <div class="pt-10 pb-12 px-6 sm:pt-16 sm:px-16 lg:py-16 lg:pr-0 xl:py-20 xl:px-20">
            <div class="lg:self-center">
              <h2 class="text-3xl font-extrabold sm:text-4xl">
                <span class="block">What if improving retention was shockingly easy? </span>
              </h2>
              <p class="mt-4 text-lg leading-6 text-indigo-200">You’d boost your company’s profitability, keep customers around longer, and demystify the reasons why people leave your product. And you’d unlock more creative ways to serve them while building a loyal customer base that stays with you for longer.</p>
            </div>
          </div>
          <div class="-mt-6 aspect-w-5 aspect-h-3 md:aspect-w-2 md:aspect-h-1">
            <img class="transform translate-x-6 translate-y-6 rounded-md object-cover object-left-top sm:translate-x-16 lg:translate-y-20" src="https://tailwindui.com/img/component-images/full-width-with-sidebar.jpg" alt="App screenshot" />
          </div>
        </div>
      </div>
    </div>
  </template>

    <!-- Testimonial -->
    <template>
      <div class="container max-w-screen-lg mt-12 mb-4 sm:my-12">
        <div class="md:grid grid-cols-4">
          <div class="hidden md:flex justify-center">
            <nuxt-img placeholder class="rounded-full h-full max-h-28" src="/images/people/jarvis-headshot.jpg" />
          </div>
          <div class="col-span-3 text">
            <p class="text-xl text-brand-black font-semibold">
              Because of Churnkey, our marketing team was able to design the best exit funnel that increases LTV,
              reduces churn, and gives us the right insights to reactivate users.
            </p>
            <div class="flex justify-between items-end mt-6 md:mt-8">
              <nuxt-img
                placeholder
                class="hidden rounded-full h-full max-h-28"
                src="/images/people/jarvis-headshot.jpg"
              />
              <div class="text-brand-brown font-semibold">
                Austin Distel, <br />
                CMO of Jasper
              </div>
              <div>
                <nuxt-img placeholder src="/images/brand/quotation-mark.svg" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>

    <!-- Problem -->
    <section>
      <div class="container max-w-screen-xl mt-24 mb-10 lg:px-40">
        <p class="md:text-4xl text-2xl font-semibold text-brand-black">
          You know churn is a problem — especially in <i>this</i> economy — but where do you even start?
          <span class="text-brand-purple">Juggling product releases and growth is hard enough.</span> And then there’s
          retention, which requires so many different disciplines to improve, it’s left as a nebulous priority with
          <span class="text-brand-red">no clear owner</span>.
        </p>
      </div>
    </section>

    <!-- Solution -->
    <section>
      <div class="container max-w-screen-xl mt-18 mb-18 lg:px-40">
        <p class="md:text-4xl text-2xl font-semibold text-brand-black">
          But if improving retention, reducing churn, and making customers happier was handled for you,
          <span class="text-brand-blue"
            >you’d boost your company’s profitability, keep customers around longer, and demystify the reasons why
            people leave your product</span
          >. On average, <span class="text-brand-green">our customers extend LTV by over 26%</span>. So if you want to
          run a healthier subscription business, let’s begin. We're already protecting over $240 million in ARR.
        </p>
      </div>

      <logo-divider />

      <!-- Transition -->
      <div class="container max-w-screen-xl my-20 md:visible text-center">
        <h2 class="md:text-5xl text-3xl font-semibold text-center text-brand-black">
          We’re everything your <span class="text-brand-green">customer-obsessed team</span> needs to improve retention,
          automatically.
        </h2>
      </div>

    <!--  Alternating TUI -->
    <template>
      <div class="relative bg-white py-16 overflow-hidden">
        <div class="relative">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-16 lg:max-w-none lg:mx-0 lg:px-0 mt-16">
              <div>
                <div class="uppercase tracking-wide text-sm font-bold text-brand-purple">
                  Benefit from Decades of Research
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-bold text-brand-black">
                    Achieve the unthinkable: offer positive cancellation experiences for everyone
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    When you deploy cancel flows, both your customers and your company benefit from what we've learned
                    from the best and the worst — from massive tech companies to shady subscription call centers. We've
                    distilled only the best, most positive practices to guide your business into retention nirvana. We
                    exist to make your customers happier while increasing your top line.
                  </p>
                  <div class="mt-6">
                    <a
                      href="/register"
                      class="inline-flex px-4 py-2 border border-transparent text-base font-semibold rounded-md shadow-sm text-white bg-brand-blue hover:bg-brand-blue-700"
                    >
                      Get Started
                    </a>
                  </div>
                  <div class="mt-8 border-t border-gray-200 pt-6">
                    <blockquote>
                        <div>
                        <p class="text-base text-gray-500">&ldquo;Cras velit quis eros eget rhoncus lacus ultrices sed diam. Sit orci risus aenean curabitur donec aliquet. Mi venenatis in euismod ut.&rdquo;</p>
                        </div>
                        <footer class="mt-3">
                        <div class="flex items-center space-x-3">
                            <div class="flex-shrink-0">
                            <img class="h-6 w-6 rounded-full" src="https://images.unsplash.com/photo-1509783236416-c9ad59bae472?ixlib=rb-=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=8&w=1024&h=1024&q=80" alt="" />
                            </div>
                            <div class="text-base font-medium text-gray-700">Marcia Hill, Digital Marketing Manager</div>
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
                  src="~/assets/images/samples/features/cancel-flows/feature-1.svg"
                  alt="Benefit from Decades of Research"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="relative">
          <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
            <div class="px-4 max-w-xl mx-auto sm:px-6 lg:py-16 lg:max-w-none lg:mx-0 lg:px-0 mt-16">
              <div>
                <div class="uppercase tracking-wide text-sm font-bold text-brand-purple">
                  Benefit from Decades of Research
                </div>
                <div class="mt-6">
                  <h2 class="text-3xl font-bold text-brand-black">
                    Achieve the unthinkable: offer positive cancellation experiences for everyone
                  </h2>
                  <p class="mt-4 text-lg text-brand-brown">
                    When you deploy cancel flows, both your customers and your company benefit from what we've learned
                    from the best and the worst — from massive tech companies to shady subscription call centers. We've
                    distilled only the best, most positive practices to guide your business into retention nirvana. We
                    exist to make your customers happier while increasing your top line.
                  </p>
                  <div class="mt-6">
                    <a
                      href="/register"
                      class="inline-flex px-4 py-2 border border-transparent text-base font-semibold rounded-md shadow-sm text-white bg-brand-blue hover:bg-brand-blue-700"
                    >
                      Get Started
                    </a>
                  </div>
                  <div class="mt-8 border-t border-gray-200 pt-6">
                    <blockquote>
                        <div>
                        <p class="text-base text-gray-500">&ldquo;Cras velit quis eros eget rhoncus lacus ultrices sed diam. Sit orci risus aenean curabitur donec aliquet. Mi venenatis in euismod ut.&rdquo;</p>
                        </div>
                        <footer class="mt-3">
                        <div class="flex items-center space-x-3">
                            <div class="flex-shrink-0">
                            <img class="h-6 w-6 rounded-full" src="https://images.unsplash.com/photo-1509783236416-c9ad59bae472?ixlib=rb-=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=8&w=1024&h=1024&q=80" alt="" />
                            </div>
                            <div class="text-base font-medium text-gray-700">Marcia Hill, Digital Marketing Manager</div>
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
                  src="~/assets/images/samples/features/cancel-flows/feature-1.svg"
                  alt="Benefit from Decades of Research"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>

      <!-- Personalized Cancel Flows -->
      <div class="container max-w-screen-xl mt-12 mb-16 lg:px-36">
        <p class="text-2xl font-semibold  md: text-brand-red">
          Reduce Voluntary Churn
        </p>

        <h3 class="md:text-4xl text-2xl font-semibold  md:">
          Our personalized cancel flows make your subscription business healthier.
        </h3>

        <a href="/feature/cancel-flows">
          <nuxt-img placeholder loading="lazy" class="w-full my-4" src="/images/samples/feature-hero-cancelflows.svg" />
        </a>

        <p class="text-xl md:text-2xl text-brand-brown font-medium leading-relaxed">
          Get the best cancel flow in the business and reduce cancellations up to 42%. Because your cancel button is a
          blunt instrument just waiting to become a growth lever. Make customers happier, drive more revenue, spend more
          time doing what you do best.
          <nuxt-link to="/feature/cancel-flows" class="text-brand-blue">
            Learn More
            <font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
          </nuxt-link>
        </p>
      </div>

      <logo-divider />

      <!-- Dunning -->
      <div class="container max-w-screen-xl mt-12 mb-16 lg:px-36">
        <p class="text-2xl font-semibold   text-brand-red">
          Recover Failed Payments
        </p>

        <h3 class="md:text-4xl text-2xl font-semibold  md:">
          Dunning so good, it needs to be free.
        </h3>

        <a href="/feature/dunning">
          <nuxt-img placeholder loading="lazy" class="w-full my-4" src="/images/samples/feature-hero-dunning.png" />
        </a>

        <p class="text-xl md:text-2xl text-brand-brown font-medium leading-relaxed">
          Losing customers to failed payments is antiquated. Come to think of it, so are all of the major dunning
          players. That’s why subscription businesses under $25K MRR get our failed payment recovery product for free.
          It’s optimized by AI models and ready to go in minutes.
          <nuxt-link to="/feature/dunning" class="text-brand-blue">
            Learn More
            <font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
          </nuxt-link>
        </p>
      </div>

      <logo-divider />

      <!-- Insight AI -->
      <div class="container max-w-screen-xl mt-12 mb-16 lg:px-36">
        <p class="text-2xl font-semibold text-brand-red">
          AI-Driven Feedback Analysis
        </p>

        <h3 class="md:text-4xl text-2xl font-semibold  md:">
          Automated customer feedback analysis will give you endless new product ideas and supercharge your
          customer-driven product development.
        </h3>

        <a href="/feature/customer-insights-ai">
          <nuxt-img placeholder loading="lazy" class="w-full my-4" src="/images/samples/feature-hero-insightsai.png" />
        </a>

        <p class="text-xl md:text-2xl text-brand-brown font-medium leading-relaxed">
          You know the only way to improve your business is to listen to customers, but it’s nearly impossible to do it
          at scale without a dedicated team. Then there are customer interviews, which everyone dreads. But with our AI
          engine, we analyze customer feedback for you and automatically categorize it so you can act on it.
          <nuxt-link to="/feature/customer-insights-ai" class="text-brand-blue">
            Learn More
            <font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
          </nuxt-link>
        </p>
      </div>

      <logo-divider />

      <!-- White Glove -->
      <div class="container max-w-screen-xl mt-12 mb-16 lg:px-36">
        <p class="text-2xl font-semibold   text-brand-red">
          Done For You
        </p>

        <p class="md:text-4xl text-2xl font-semibold  md:">
          You're busy. We're churn experts. So we'll do all the work for you.
        </p>

        <a href="/feature/managed-accounts">
          <nuxt-img placeholder loading="lazy" class="w-full my-4" src="/images/samples/feature-hero-white-glove.svg" />
        </a>

        <p class="text-xl md:text-2xl text-brand-brown font-medium leading-relaxed">
          We'll handle everything retention for you so you can focus on what you do best: product, growth, and
          customers. Think of Churnkey as your "set it and forget it" magic churn reducer. Available as part of our
          Premium Services.
          <nuxt-link to="/feature/managed-accounts" class="text-brand-blue">
            Learn More
            <font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
          </nuxt-link>
        </p>
      </div>

      <logo-divider />

      <!-- Segmentation -->
      <div class="container max-w-screen-xl mt-12 mb-16 lg:px-36">
        <p class="text-2xl font-semibold  md: text-brand-red">
          At-Scale Personalized Everything
        </p>

        <h3 class="md:text-4xl text-2xl font-semibold  md:">
          Target specific customers and serve up unique offers for each of them.
        </h3>

        <a href="feature/customer-segmentation">
          <nuxt-img placeholder loading="lazy" class="w-full my-4" src="/images/samples/feature-hero-segments.svg" />
        </a>

        <p class="text-xl md:text-2xl text-brand-brown font-medium leading-relaxed">
          French customers, free-trial customers; free-loading customers - your customer base has a ton of different
          faces. Churnkey is aware of the
          <span class="text-brand-black">nuance within your customer base</span>
          and adapts accordingly. After all, someone who signed up yesterday should be spoken to differently from a
          customer who’s been a paying subscriber for years.
          <nuxt-link to="/feature/customer-segmentation" class="text-brand-blue">
            Learn More
            <font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
          </nuxt-link>
        </p>
      </div>

      <logo-divider />

      <!-- Dynamic Deals -->
      <div class="container max-w-screen-xl mt-12 mb-16 lg:px-36">
        <p class="text-2xl font-semibold  text-brand-red">
          Deals That Appeal
        </p>

        <h3 class="md:text-4xl text-2xl font-semibold font-semibold">
          Even customers that love your product sometimes need a pause.
        </h3>

        <a href="feature/dynamic-offers">
          <nuxt-img placeholder loading="lazy" class="w-full my-4" src="/images/samples/feature-hero-offers.svg" />
        </a>

        <p class="text-xl md:text-2xl text-brand-brown font-medium leading-relaxed">
          Understanding the situational realities of your customer base — and empathizing with them — engenders loyalty
          and makes everyone happier. Think: right customer, right message, right time.
          <span class="text-brand-black">Dynamically trigger</span>
          deals and interventions based on variables like lifetime value, subscription tier, duration, and much more.
          <nuxt-link to="/feature/dynamic-offers" class="text-brand-blue">
            Learn More
            <font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
          </nuxt-link>
        </p>
      </div>

      <logo-divider />

      <!-- Metrics-->
      <div class="container max-w-screen-xl mt-12 mb-16 lg:px-36">
        <p class="text-2xl font-semibold text-brand-red">
          Powerful Metrics
        </p>

        <h3 class="md:text-4xl text-2xl font-semibold  md:">
          Metrics that don’t require a data scientist to be useful (while making you look good).
        </h3>

        <a href="feature/cancellation-insights">
          <nuxt-img placeholder loading="lazy" class="w-full my-4" src="/images/samples/feature-hero-metrics.png" />
        </a>

        <p class="text-xl md:text-2xl text-brand-brown font-medium">
          You don’t have time to parse overloaded charts and confusing terminology. Churnkey’s best-in-class analytics
          speak plainly, helping you and your team understand revenue increases, offer uptake, recovery rates, and more.
          <nuxt-link to="/feature/cancellation-insights" class="text-brand-blue">
            Learn More
            <font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
          </nuxt-link>
        </p>
      </div>

      <logo-divider />

      <!-- Session Recordings -->
      <div class="container max-w-screen-xl mt-12 mb-16 lg:px-36">
        <p class="text-2xl font-semibold text-brand-red">
          Session Recordings
        </p>

        <h3 class="md:text-4xl text-2xl font-semibold">
          Watch which offers work, and which ones need work.
        </h3>

        <video controls class="rounded-3xl my-4">
          <source src="/images/samples/features/session-recording.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        <p class="text-xl md:text-2xl text-brand-brown font-medium leading-relaxed">
          See how every customer reacts,
          <span class="text-brand-black">in real-time session recordings</span>, to the offers you present to them.
          Watch what gives them pause and what makes them pause, so you can tune your offboarding experiences.
          <nuxt-link to="/feature/session-recordings" class="text-brand-blue">
            Learn More
            <font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
          </nuxt-link>
        </p>
      </div>

      <logo-divider />

      <!-- Real-Time Alerts -->
      <div class="container max-w-screen-xl mt-12 mb-16 lg:px-36">
        <p class="text-2xl font-semibold  md: text-brand-red">
          Real-Time Alerts
        </p>

        <h3 class="md:text-4xl text-2xl font-semibold  md:">
          Keep your finger on the pulse of your customer base with Slack alerts, email notifications and weekly reports.
        </h3>

        <nuxt-img placeholder loading="lazy" class="w-full my-4" src="/images/samples/feature-hero-alerts.svg" />

        <p class="text-xl md:text-2xl text-brand-brown font-medium leading-relaxed">
          Worried about a longtime customer’s happiness? Launch a new pricing plan and want to see who’s thinking about
          leaving? Get real-time alerts for every
          <span class="text-brand-black">cancellation attempt, every offer taken, every pause.</span>
        </p>
      </div>

      <logo-divider />

      <!-- No Code Required -->
      <div class="container max-w-screen-xl mt-12 mb-16 lg:px-36">
        <p class="text-2xl font-semibold  md: text-brand-red">
          Easy Optimization
        </p>

        <h3 class="md:text-4xl text-2xl font-semibold  md:">
          Create new offers, polish your copy, tweak branding. All instantaneously with our best-in-class flow builders.
        </h3>

        <a href="feature/no-code-editor">
          <nuxt-img placeholder loading="lazy" class="w-full my-4" src="/images/samples/feature-hero-no-code.svg" />
        </a>

        <p class="text-xl md:text-2xl text-brand-brown font-medium leading-relaxed">
          Connect your payment processor, copy and paste Churnkey's code snippet, and that's it. No more engineering
          help required.
          <span class="text-brand-black">Build and modify every piece of your retention experience</span>
          whenever you need to.
          <nuxt-link to="/feature/no-code-editor" class="text-brand-blue">
            Learn More
            <font-awesome-icon :icon="['fas', 'arrow-right']" size="xs" />
          </nuxt-link>
        </p>
      </div>
    </section>

    <div class="container max-w-screen-xl text-center">
      <nuxt-img placeholder loading="lazy" class="my-4 inline" src="/images/brand/squiggle.svg" />
    </div>

    <!-- This example requires Tailwind CSS v2.0+ -->
    <div class="pt-0 sm:pt-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-4xl mx-auto text-center">
          <h2 class="text-2xl font-bold text-brand-black sm:text-3xl">
            A Baseline Churnkey Experience
          </h2>
        </div>
      </div>
      <div class="mt-10 pb-12 bg-white sm:pb-16">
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
                    Reactivation After Pause
                  </dt>
                  <dd class="order-1 text-4xl font-semibold text-brand-purple">
                    65%
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="container max-w-screen-xl text-center">
      <nuxt-img placeholder loading="lazy" class="my-4 inline" src="/images/brand/squiggle.svg" />
    </div>

    <!-- Testimonial -->
    <section>
      <Testimonial image="/images/people/oneup-headshot.png">
        Honestly, Churnkey is easily worth the cost for its cancellation feedback alone. We've been able to gain so much
        insight into why users want to cancel so we can add features or fix issues.

        <template v-slot:author>
          Davis Baer, <br />
          Co-founder of OneUp
        </template>
      </Testimonial>
    </section>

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
  title: `Personalized retention automation for a healthier subscription business | Churnkey`,
  description: `Churnkey handles all of your subscription business' retention efforts. Cut churn in minutes thanks to personalized cancel flows, modern dunning, and AI-powered customer feedback analysis. Book a demo or try it free.`,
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
