<template>
  <div class="container max-w-screen-lg my-24">
    <div class="md:grid grid-cols-4">
      <div class="hidden md:flex justify-center">
        <img class="rounded-full h-full max-h-28" :src="image" />
      </div>

      <div class="col-span-3 text">
        <p class="text-xl text-brand-black font-semibold tracking-tight">
          <slot></slot>
        </p>

        <div class="flex justify-between items-end mt-6 md:mt-8">
          <img class="hidden rounded-full h-full max-h-28" :src="image" />

          <div class="text-brand-brown font-semibold">
            <slot name="author"></slot>
          </div>

          <div>
            <img :src="require(`~/assets/images/brand/quotation-mark.svg`)" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Testimonial',
  // eslint-disable-next-line vue/require-prop-types
  props: ['image'],
};
</script>
