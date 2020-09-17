<template>
  <div>
    <section class="section">
      <div class="container">
        <el-divider></el-divider>
        <nav class="level">
          <div class="level-left">
            <nuxt-link to="/" class="level-item">
              <span class="has-text-weight-bold has-margin-left">ChurnKey</span>
            </nuxt-link>
            <a href="mailto:hey@churnkey.co" target="_blank" class="level-item">Contact Us</a>
          </div>
          <div class="level-right">
            <nuxt-link to="/" class="level-item">
              <img :src="require(`~/assets/images/brand/IconSquare.png`)" style="height: 36px;" />
            </nuxt-link>
          </div>
        </nav>
      </div>
    </section>
  </div>
</template>

<style lang="scss" scoped>
.level-item {
  font-weight: 400;
  font-size: 1em;
  color: black;
}
</style>
