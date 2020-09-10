<template>
  <div class="root">
    <img :src="require(`~/assets/images/brand/IconSquare.png`)" style="height: 2.75em;width: auto;" />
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
  margin: 16px auto 16px;
}
</style>
