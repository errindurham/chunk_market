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
            <a href="mailto:rob@churnkey.co" target="_blank" class="level-item">Contact Us</a>
          </div>
          <div class="level-right">
            <nuxt-link to="/" class="level-item">
              <el-image
                :src="require(`~/assets/images/brand/IconSquare.png`)"
                style="height: 1.75em;width: auto;"
              ></el-image>
            </nuxt-link>
          </div>
        </nav>
      </div>
    </section>
  </div>
</template>

<style lang="scss" scoped>
.level-item {
  color: #4a4a4a;
  margin-left: 30px;
  font-weight: 400;
  font-size: 0.85em;
  text-transform: uppercase;
}
</style>
