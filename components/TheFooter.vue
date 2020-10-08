<template>
  <div>
    <section class="py-8">
      <div class="container w-max-screen-lg">
        <el-divider></el-divider>
        <div class="lg:flex lg:items-center lg:justify-between">
          <div class="lg:flex lg:items-center lg:justify-start flex-shrink-0">
            <nuxt-link to="/">
              <span class="font-bold mx-4 text-brand-black">ChurnKey</span>
            </nuxt-link>
            <a href="mailto:hey@churnkey.co" target="_blank" class="mx-4 text-brand-black">Contact Us</a>
          </div>
          <div class="lg:flex lg:items-center lg:justify-end flex-shrink-0">
            <nuxt-link to="/">
              <img :src="require(`~/assets/images/brand/IconSquare.png`)" style="height: 36px;" />
            </nuxt-link>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
