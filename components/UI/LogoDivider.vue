<template>
  <div class="root">
    <img :src="require(`~/assets/images/brand/IconSquare.png`)" style="height: 3.25em;width: auto; margin: 0 auto;" />
  </div>
</template>

<script>
export default {
  name: 'LogoDivider',
};
</script>

<style lang="scss" scoped>
.root {
  text-align: center;
  position: relative;
  z-index: 1;
  margin: 32px auto 32px;
}
</style>
