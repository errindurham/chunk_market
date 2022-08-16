<template>
  <div>
    <!-- Transition -->
    <div class="container max-w-screen-xl mt-20 md:visible text-center">
      <h2 class="md:text-5xl text-3xl font-semibold text-center text-brand-black">
        These <span class="text-brand-green">customer-obsessed teams</span> use Churnkey to improve retention,
        automatically.
      </h2>
    </div>

    <logo-divider />

    <template>
      <div class="relative bg-white pb-8">
        <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:gap-24 lg:items-start">
          <div class="relative sm:py-16 lg:py-0">
            <div aria-hidden="true" class="hidden sm:block lg:absolute lg:inset-y-0 lg:right-0 lg:w-screen">
              <div class="absolute inset-y-0 right-1/2 w-full bg-brand-light-sand rounded-r-3xl lg:right-72" />
            </div>
            <div class="relative mx-auto max-w-md px-4 sm:max-w-3xl sm:px-6 lg:px-0 lg:max-w-none lg:py-20">
              <!-- Testimonial card-->
              <div class="relative pt-64 pb-10 rounded-2xl shadow-xl overflow-hidden">
                <img
                  class="absolute inset-0 w-full object-cover"
                  src="~/static/images/case-studies/one-shot.png"
                  alt=""
                />
                <div class="absolute inset-0 bg-brand-blue mix-blend-multiply" />
                <div class="absolute inset-0 bg-gradient-to-t from-[#E56575] via-[#694FF5] opacity-70" />
                <div class="relative px-8">
                  <div>
                    <img class="h-12" src="~/static/images/case-studies/oneup.svg" alt="OneUp" />
                  </div>
                  <blockquote class="mt-8">
                    <div class="relative text-lg font-medium text-white md:flex-grow">
                      <svg
                        class="absolute top-0 left-0 transform -translate-x-3 -translate-y-2 h-8 w-8 text-brand-yellow opacity-40"
                        fill="currentColor"
                        viewBox="0 0 32 32"
                        aria-hidden="true"
                      >
                        <path
                          d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z"
                        />
                      </svg>
                      <p class="relative">
                        Honestly, Churnkey is easily worth the cost for its cancellation feedback alone. We've been able
                        to gain so much insight into why users want to cancel so we can add features or fix issues.
                      </p>
                    </div>

                    <footer class="mt-4">
                      <p class="text-base font-semibold text-white">Davis Baer, CEO at OneUp</p>
                    </footer>
                  </blockquote>
                </div>
              </div>
            </div>
          </div>

          <div class="relative mx-auto max-w-md px-4 sm:max-w-3xl sm:px-6 lg:px-0">
            <!-- Content area -->
            <div class="pt-12 sm:pt-16 lg:pt-20">
              <h2 class="text-3xl text-gray-900 font-bold tracking-tight sm:text-4xl sm:tracking-tight">
                Cutting churn by 20% by ditching internal tools
              </h2>
              <div class="mt-6 text-brand-brown space-y-6">
                <p class="text-lg">
                  When customers cancelled their OneUp accounts, Baer had no easy way to determine why that customer
                  left. So he and his partner created automatic email campaigns that asked churning customers why they
                  cancelled. But this email had very low response rates and the project had a low return on its
                  investment.
                </p>
                <p class="text-base leading-7">
                  OneUp decided to jettison its in-house feedback collection system and chose to implement Churnkey’s
                  cancellation and customer insights survey. Because the survey happens at the moment of cancellation —
                  and responses can be required — every cancellation becomes its own story, not just a vague data point.
                </p>
                <p class="text-base leading-7">
                  Armed with cancellation feedback that OneUp’s user interface design appears outdated — and that
                  trialing customers were cancelling specifically because of it — Baer and his partners realized that
                  they needed to reprioritize a user interface update. Now, they’re about to launch a fresh UI. With it,
                  they hope to increase free trial conversions.
                </p>
                <p class="text-base leading-7">
                  “Without Churnkey,” Baer said, “I am pretty certain that [the UI update] was something we would have
                  continued to put off again and again because we wouldn't have realized that our user interface was
                  causing the cancellations.”
                </p>
              </div>
            </div>

            <!-- Stats section -->
            <div class="mt-10">
              <dl class="grid grid-cols-2 gap-x-4 gap-y-8">
                <div v-for="stat in stats" :key="stat.label" class="border-t-2 border-gray-100 pt-6">
                  <dt class="text-base font-medium text-brand-brown">{{ stat.label }}</dt>
                  <dd class="text-3xl font-bold tracking-tight text-gray-900">{{ stat.value }}</dd>
                </div>
              </dl>
              <div class="mt-10">
                <a href="/register" class="text-base font-medium text-brand-blue">
                  Reduce your churn now <span aria-hidden="true">&rarr;</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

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

      <div class="relative bg-white pb-8">
        <div class="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:gap-24 lg:items-start">
          <div class="relative sm:py-16 lg:py-0">
            <div aria-hidden="true" class="hidden sm:block lg:absolute lg:inset-y-0 lg:right-0 lg:w-screen">
              <div class="absolute inset-y-0 right-1/2 w-full bg-brand-light-sand rounded-r-3xl lg:right-72" />
            </div>
            <div class="relative mx-auto max-w-md px-4 sm:max-w-3xl sm:px-6 lg:px-0 lg:max-w-none lg:py-20">
              <!-- Testimonial card-->
              <div class="relative pt-64 pb-10 rounded-2xl shadow-xl overflow-hidden">
                <img
                  class="absolute inset-0 h-full w-full object-cover"
                  src="~/static/images/case-studies/zubtitle.png"
                  alt=""
                />
                <div class="absolute inset-0 bg-brand-blue mix-blend-multiply" />
                <div class="absolute inset-0 bg-gradient-to-t from-[#E56575] via-[#694FF5] opacity-40" />
                <div class="relative px-8">
                  <div>
                    <img
                      class="h-12"
                      src="https://assets.website-files.com/628f37915670b51c4608a234/629f5afbe7f970fa7b5e2884_Logo.svg"
                      alt="Zubtitle"
                    />
                  </div>
                  <blockquote class="mt-8">
                    <div class="relative text-lg font-medium text-white md:flex-grow">
                      <svg
                        class="absolute top-0 left-0 transform -translate-x-3 -translate-y-2 h-8 w-8 opacity-70 text-brand-yellow"
                        fill="currentColor"
                        viewBox="0 0 32 32"
                        aria-hidden="true"
                      >
                        <path
                          d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z"
                        />
                      </svg>
                      <p class="relative">
                        Being a startup founder means knowing what to delegate and when. Churnkey automatically supports
                        our customers when their payments fail. Better yet, it pays for itself.
                      </p>
                    </div>

                    <footer class="mt-4">
                      <p class="text-base font-semibold text-white">Baird Hall, Co-founder Zubtitle</p>
                    </footer>
                  </blockquote>
                </div>
              </div>
            </div>
          </div>

          <div class="relative mx-auto max-w-md px-4 sm:max-w-3xl sm:px-6 lg:px-0">
            <!-- Content area -->
            <div class="pt-12 sm:pt-16 lg:pt-20">
              <h2 class="text-3xl text-gray-900 font-bold tracking-tight sm:text-4xl sm:tracking-tight">
                A 28% drop in churn and 26% LTV extension in only 2 months
              </h2>
              <div class="mt-6 text-brand-brown space-y-6">
                <p class="text-lg">
                  Zubtitle mainly serves video creators that are creating content for social media. Because they
                  commonly batch their video content by recording in bulk and releasing over time, there were often
                  periods where users needed to pause their account in between these “batched” work sessions. The team
                  built a custom cancellation flow where users could enter a reason for cancelling. Unfortunately, this
                  method provided inconsistent data and it was difficult to report on given that it was just stored in
                  the database.
                </p>
                <p class="text-base leading-7">
                  Not only did Zubtitle need a more reliable way to offer subscription pauses to its customers—it was an
                  in-house solution susceptible to API changes—but the company also needed clean, accessible, and
                  accurate data from cancelling customers. Turning to Churnkey, Zubtitle immediately saw churn drop with
                  an array of offboarding offers: subscription pauses, discounts, so-called “hidden” plans, and funnels
                  into customer support teams.
                </p>
                <p class="text-base leading-7">
                  Because Zubtitle was able to offload these features to a reliable partner, they were able to focus on
                  growth and optimizing their offboarding offers, lowering churn from ~10% to 7.2%. Almost a quarter of
                  customers who would have cancelled have remained on as customers.
                </p>
              </div>
            </div>

            <!-- Stats section -->
            <div class="mt-10">
              <dl class="grid grid-cols-2 gap-x-4 gap-y-8">
                <div v-for="stat in stats" :key="stat.label" class="border-t-2 border-gray-100 pt-6">
                  <dt class="text-base font-medium text-brand-brown">{{ stat.label }}</dt>
                  <dd class="text-3xl font-bold tracking-tight text-gray-900">{{ stat.value }}</dd>
                </div>
              </dl>
              <div class="mt-10">
                <a href="/register" class="text-base font-medium text-brand-blue">
                  Reduce your churn now <span aria-hidden="true">&rarr;</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>

    <!-- Testimonial -->
    <section class="">
      <Testimonial image="/images/people/grant-headshot.png">
        No founder wants to think about failed payments or has the time to deal with them. Churnkey stepped up and did
        it for us — setting us up quickly and optimizing everything — so we could focus on what we love to do: ship fast
        and grow faster.

        <template v-slot:author>
          Grant Cooper, <br />
          Co-founder of Cometly
        </template>
      </Testimonial>
    </section>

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
  title: `Happy Customers | Churnkey`,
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

<!-- 
<script setup>
const stats = [
  { label: 'Founded', value: '2021' },
  { label: 'Employees', value: '5' },
  { label: 'Beta Users', value: '521' },
  { label: 'Raised', value: '$25M' },
]
</script>
-->
