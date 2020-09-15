<template>
  <nav class="navbar is-spaced has-shadow" role="navigation" aria-label="main navigation">
    <div class="container">
      <div class="navbar-brand">
        <nuxt-link to="/" class="navbar-item">
          <img :src="require(`~/assets/images/brand/IconSquare.png`)" style="height: 1.75em;width: auto;" />
          <span class="has-text-weight-bold is-size-5 has-small-margin-left">ChurnKey</span>
        </nuxt-link>
        <a
          id="navbarMenuBurger"
          role="button"
          class="navbar-burger burger"
          aria-label="menu"
          aria-expanded="false"
          data-target="navbarMenu"
        >
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
        </a>
      </div>
      <div id="navbarMenu" class="navbar-menu">
        <div class="navbar-end">
          <nuxt-link to="/pricing" class="navbar-item">Pricing</nuxt-link>
          <nuxt-link to="/blog" class="navbar-item">Blog</nuxt-link>
          <div class="has-margin-left">
            <a href="https://calendly.com/churnkeyco/demo" class="has-text-black has-text-weight-bold" target="_blank">
              <el-button type="primary has-text-weight-bold">
                Book a Demo →
              </el-button>
            </a>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>

<script>
export default {
  name: 'TheNavbar',
  watch: {
    // eslint-disable-next-line
    $route() {
      const elements = [document.getElementById('navbarMenu'), document.getElementById('navbarMenuBurger')];
      elements.forEach((el) => {
        if (el) {
          el.classList.remove('is-active');
        }
      });
    },
  },
  mounted() {
    const $navbarBurgers = Array.prototype.slice.call(document.querySelectorAll('.navbar-burger'), 0);
    if ($navbarBurgers.length > 0) {
      $navbarBurgers.forEach((el) => {
        el.addEventListener('click', () => {
          const { target } = el.dataset;
          const $target = document.getElementById(target);
          // Toggle the "is-active" class on both the "navbar-burger" and the "navbar-menu"
          el.classList.toggle('is-active');
          $target.classList.toggle('is-active');
        });
      });
    }
  },
};
</script>

<style lang="scss" scoped>
.navbar {
  z-index: 3;
}
.navbar-item {
  font-weight: 600;
  color: #434343;
  font-size: 0.95em;
}
</style>
