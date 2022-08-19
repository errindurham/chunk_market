<template>
  <section class="py-12 overflow-hidden md:py-20 lg:py-24">
    <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- 
      <svg class="absolute top-full right-full transform translate-x-1/3 -translate-y-1/4 lg:translate-x-1/2 xl:-translate-y-1/2" width="404" height="404" fill="none" viewBox="0 0 404 404" role="img" aria-labelledby="svg-workcation">
        <title id="svg-workcation">Workcation</title>
      </svg>
      -->
      <div class="relative">
        <!-- <img class="mx-auto h-8" :src="logo" /> -->
        <blockquote class="mt-10">
          <div class="max-w-3xl mx-auto text-center text-xl md:text-2xl leading-9 font-medium text-brand-black">
            <p>
              &ldquo;
              <slot></slot>
              &rdquo;
            </p>
          </div>
          <footer class="mt-8">
            <div class="md:flex md:items-center md:justify-center">
              <div class="md:flex-shrink-0">
                <img class="mx-auto h-10 w-10 rounded-full" :src="image" />
              </div>
              <div class="mt-3 text-center md:mt-0 md:ml-4 md:flex md:items-center">
                <div class="text-base font-medium text-brand-black">            
                  <slot name="author"></slot>
                </div>

                <svg class="hidden md:block mx-1 h-5 w-5 text-brand-yellow" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M11 0h3L9 20H6l5-20z" />
                </svg>

                <div class="text-base font-medium text-brand-brown">
                  <slot name="title">
                  </slot>
                </div>
              </div>
            </div>
          </footer>
        </blockquote>
      </div>
    </div>
  </section>
</template>




<script>
export default {
  name: 'Testimonial',
  // eslint-disable-next-line vue/require-prop-types
  props: ['logo'],
  props: ['image'],
};
</script>
