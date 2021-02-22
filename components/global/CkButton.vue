<template>
  <button
    type="button"
    class="ck-button text-white border-transparent border-4 hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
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
    @apply tracking-wide;
    @apply px-6;
    @apply py-4;
  }
}
</style>
