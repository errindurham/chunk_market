<template>
  <button
    :type="type"
    @click="$emit('buttonClick')"
    class="ck-button text-white hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
    :class="{
      [bg]: true,
      [color]: true,
      [border]: true,
      [`size-${size}`]: true,
    }"
  >
    <slot></slot>
  </button>
</template>

<script>
export default {
  name: 'CkButton',
  props: {
    type: {
      type: String,
      default: 'button',
    },
    size: {
      type: String,
      default: 'md',
    },
    bg: {
      type: String,
      default: 'bg-brand-blue',
    },
    color: {
      type: String,
      default: 'text-white',
    },
    border: {
      type: String,
      default: '',
    },
  },
};
</script>

<style lang="scss" scoped>
.ck-button {
  @apply inline-flex;
  @apply items-center;
  @apply px-4;
  @apply py-2;
  @apply text-base;
  @apply font-medium;
  @apply rounded-md;
  @apply shadow-sm;
  &.size-sm {
    @apply px-3;
    @apply py-2;
    @apply text-sm;
  }
  &.size-lg {
    @apply font-semibold;
    @apply px-16;
    @apply py-4;
  }

  box-shadow: 0 0 0, 0 4px 8px rgba(0, 0, 0, 0.15);

  &:active {
    background-image: linear-gradient(#00000008, #00000008) !important;
    box-shadow: 0px 0px 1px rgba(0, 0, 0, 0.15), 0px 3px 6px rgba(0, 0, 0, 0.12);
    -webkit-transform: scale(0.97);
    -moz-transform: scale(0.97);
    -ms-transform: scale(0.97);
    transform: scale(0.97);
    transition: transform 100ms ease-out;
  }
}
</style>
