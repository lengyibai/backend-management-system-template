<script setup lang="ts" name="home">
const backgroundImageList = ["welcome", "welcome", "welcome", "welcome"].map((name, index) => ({
  key: `${name}-${index}`,
  src: new URL(`../../assets/images/${name}.png`, import.meta.url).href,
}));
</script>

<template>
  <div class="home">
    <img v-for="item in backgroundImageList" :key="item.key" class="home-bg" :src="item.src" alt="welcome" />
  </div>
</template>

<style scoped lang="less">
@import url("./index.less");
</style>
