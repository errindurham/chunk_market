<template>
  <div class="md:grid grid-cols-2 text-left mx-6 font-medium">
    <a href="https://churnkey.co/blog/" class="mb-8 flex justify-center group">
      <img :src="require(`~/assets/images/brand/resources-blog.svg`)" />
      <div class="w-56 ml-4">
        <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Blog</h4>
        <p class="text-brand-brown group-hover:text-brand-blue">Updates, thoughts, &amp; news</p>
      </div>
    </a>
    <a href="https://churnkey.co/resources/" class="mb-8 flex justify-center group">
      <img :src="require(`~/assets/images/brand/resources-resources.svg`)" />
      <div class="w-56 ml-4">
        <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Resources</h4>
        <p class="text-brand-brown group-hover:text-brand-blue">Deep dives, tips, &amp; guides</p>
      </div>
    </a>
    <a href="https://churnkey.co/reports/state-of-retention-2024/" class="mb-8 flex justify-center  group">
      <img :src="require(`~/assets/images/brand/resources-report.svg`)" />
      <div class="w-56 ml-4">
        <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">State of Retention</h4>
        <p class="text-brand-brown group-hover:text-brand-blue">Exclusive industry benchmarks</p>
      </div>
    </a>
    <a href="https://churnkey.co/subscription-heroes" class="mb-8 flex justify-center  group">
      <img :src="require(`~/assets/images/brand/resources-show-1.svg`)" />
      <div class="w-56 ml-4">
        <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Subscription Heroes</h4>
        <p class="text-brand-brown group-hover:text-brand-blue">Level up with our show</p>
      </div>
    </a>

    <nuxt-link to="/case-studies/" class="mb-8 flex justify-center  group">
      <img :src="require(`~/assets/images/brand/resources-customers.svg`)" />
      <div class="w-56 ml-4">
        <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Case Studies</h4>
        <p class="text-brand-brown group-hover:text-brand-blue">We ♥ our customers</p>
      </div>
    </nuxt-link>

    <a href="https://churnkey.co/newsletter/" class="mb-8 flex justify-center  group">
      <img :src="require(`~/assets/images/brand/resources-newsletter.svg`)" />
      <div class="w-56 ml-4">
        <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Our Newsletter</h4>
        <p class="text-brand-brown group-hover:text-brand-blue">3,500 strong &amp; growing</p>
      </div>
    </a>

    <a href="https://docs.churnkey.co" class="mb-8 flex justify-center  group">
      <img :src="require(`~/assets/images/brand/resources-docs.svg`)" />
      <div class="w-56 ml-4">
        <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Developer Docs</h4>
        <p class="text-brand-brown group-hover:text-brand-blue">To get going in no time</p>
      </div>
    </a>

    <nuxt-link to="/how-it-works/" class="mb-8 flex justify-center  group">
      <img :src="require(`~/assets/images/brand/resources-how-it-works.svg`)" />
      <div class="w-56 ml-4">
        <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">How Churnkey Works</h4>
        <p class="text-brand-brown group-hover:text-brand-blue">Just the facts, ma'am</p>
      </div>
    </nuxt-link>

    <nuxt-link to="/press/" class="mb-8 flex justify-center  group">
      <img :src="require(`~/assets/images/brand/resources-press.svg`)" />
      <div class="w-56 ml-4">
        <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Press Appearances</h4>
        <p class="text-brand-brown group-hover:text-brand-blue">NOT the cure for boredom...</p>
      </div>
    </nuxt-link>

  </div>
</template>

<script>
export default {
  name: 'Features',
};
</script>
