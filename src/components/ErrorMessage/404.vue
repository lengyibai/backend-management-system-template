<script setup lang="ts" name="404">
import { useRouter } from "vue-router";

const router = useRouter();
</script>

<template>
  <div class="not-container">
    <img src="@/assets/images/404.png" class="not-img" alt="404" />
    <div class="not-detail">
      <div class="code">404</div>
      <div class="message">抱歉，您访问的页面不存在</div>
      <el-button type="primary" @click="router.back">返回上一页</el-button>
    </div>
  </div>
</template>

<style scoped lang="less">
@import url("./index.less");
</style>
