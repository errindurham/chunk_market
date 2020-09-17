<template>
  <div class="root has-background-white has-border-sand has-border-radius-10">
    <div class="icon-container">
      <font-awesome-layers full-width class="fa-4x fa-fw">
        <font-awesome-icon :icon="['fas', 'circle']" :style="{ color }" />
        <font-awesome-icon :icon="icon" :style="{ color: '#00000066' }" transform="shrink-8"></font-awesome-icon>
      </font-awesome-layers>
    </div>
    <div class="has-margin-horizontal has-margin-vertical has-small-padding-bottom">
      <p class="has-text-weight-semibold"><slot></slot></p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'IconCard',
  props: {
    icon: {
      type: Array,
      required: true,
    },
    text: {
      type: String,
      required: true,
    },
    color: {
      type: String,
      required: true,
    },
  },
};
</script>

<style lang="scss" scoped>
.root {
  position: relative;
  padding-top: 50px;
  .icon-container {
    position: absolute;
    top: -25px;
    left: 10px;
  }
}
</style>
