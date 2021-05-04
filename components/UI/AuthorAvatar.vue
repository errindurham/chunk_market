<template>
  <img class="h-10 w-10 rounded-full" :src="imageSrc" :alt="name" />
</template>

<script>
export default {
  props: {
    name: {
      type: String,
      default: 'logo',
    },
  },
  computed: {
    imageSrc() {
      const path = this.name.toLowerCase().replace(' ', '-');
      if (path.length > 20) {
        return '/people/logo/png';
      } else {
        return `/people/${path}.png`;
      }
    },
  },
};
</script>
