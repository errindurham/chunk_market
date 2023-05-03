<template>
  <div class="md:grid grid-cols-2 text-left mx-6 font-medium">
    <nuxt-link to="/resources" class="mb-8 flex justify-center group">
      <img :src="require(`~/assets/images/brand/resources-resources.svg`)" />
      <div class="w-56 ml-4">
        <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Resources</h4>
        <p class="text-brand-brown group-hover:text-brand-blue">Deep dives, tips, &amp; guides</p>
      </div>
    </nuxt-link>
<!--
    <nuxt-link to="/subscription-heroes" class="mb-8 flex justify-center  group">
      <img :src="require(`~/assets/images/brand/resources-show-1.svg`)" />
      <div class="w-56 ml-4">
        <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Subscription Heroes</h4>
        <p class="text-brand-brown group-hover:text-brand-blue">Level up with our show</p>
      </div>
    </nuxt-link>
-->
    <nuxt-link to="/blog" class="mb-8 flex justify-center  group">
      <img :src="require(`~/assets/images/brand/resources-blog.svg`)" />
      <div class="w-56 ml-4">
        <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Churnkey Blog</h4>
        <p class="text-brand-brown group-hover:text-brand-blue">Insights &amp; product updates</p>
      </div>
    </nuxt-link>

    <nuxt-link to="/case-studies" class="mb-8 flex justify-center  group">
      <img :src="require(`~/assets/images/brand/resources-customers.svg`)" />
      <div class="w-56 ml-4">
        <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Our Customers</h4>
        <p class="text-brand-brown group-hover:text-brand-blue">Love us for what we do</p>
      </div>
    </nuxt-link>

    <a href="https://docs.churnkey.co" class="mb-8 flex justify-center  group">
      <img :src="require(`~/assets/images/brand/resources-docs.svg`)" />
      <div class="w-56 ml-4">
        <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Developer Docs</h4>
        <p class="text-brand-brown group-hover:text-brand-blue">Get going in no time</p>
      </div>
    </a>

    <nuxt-link to="/how-it-works" class="mb-8 flex justify-center  group">
      <img :src="require(`~/assets/images/brand/resources-how-it-works.svg`)" />
      <div class="w-56 ml-4">
        <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">How Churnkey Works</h4>
        <p class="text-brand-brown group-hover:text-brand-blue">Just the facts, ma'am</p>
      </div>
    </nuxt-link>
  </div>

  <!--
    <nuxt-link to="/feature/customer-segmentation" class="mb-8 flex justify-center md:justify-start group">
      <img :src="require(`~/assets/images/brand/nav-segments.svg`)" />
      <div class="w-56 ml-4">
        <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Customer Segments</h4>
        <p class="text-brand-brown group-hover:text-brand-blue">Automatic personalization</p>
      </div>
    </nuxt-link>

    <nuxt-link to="/feature/dynamic-offers" class="mb-8 flex justify-center md:justify-end group">
      <img :src="require(`~/assets/images/brand/nav-offers.svg`)" />
      <div class="w-56 ml-4">
        <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Targeted Offers</h4>
        <p class="text-brand-brown group-hover:text-brand-blue">Increase delight, reduce churn</p>
      </div>
    </nuxt-link>

    <nuxt-link to="/feature/subscription-pauses" class="mb-8 flex justify-center md:justify-start group">
      <img :src="require(`~/assets/images/brand/nav-pauses.svg`)" />
      <div class="w-56 ml-4">
        <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Subscription Pauses</h4>
        <p class="text-brand-brown group-hover:text-brand-blue">Freeze payments, limit access</p>
      </div>
    </nuxt-link>

    <nuxt-link to="/feature/no-code-editor" class="mb-8 flex justify-center md:justify-end group">
      <img :src="require(`~/assets/images/brand/nav-no-code.svg`)" />
      <div class="w-56 ml-4">
        <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">No-Code Editing</h4>
        <p class="text-brand-brown group-hover:text-brand-blue">Tweak everything without help</p>
      </div>
    </nuxt-link>

    <nuxt-link to="/feature/session-recordings" class="mb-8 flex justify-center md:justify-start group">
      <img :src="require(`~/assets/images/brand/nav-recordings.svg`)" />
      <div class="w-56 ml-4">
        <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Session Recordings</h4>
        <p class="text-brand-brown group-hover:text-brand-blue">Experience every flow</p>
      </div>
    </nuxt-link>

    <nuxt-link to="/feature/webhooks" class="mb-8 flex justify-center md:justify-end group">
      <img :src="require(`~/assets/images/brand/nav-webhooks.svg`)" />
      <div class="w-56 ml-4">
        <h4 class="text-brand-black font-semibold group-hover:text-brand-blue">Webhooks</h4>
        <p class="text-brand-brown group-hover:text-brand-blue">Custom callbacks</p>
      </div>
    </nuxt-link>
  -->
</template>

<script>
export default {
  name: 'Features',
};
</script>
