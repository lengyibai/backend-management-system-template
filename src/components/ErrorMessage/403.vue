<script setup lang="ts" name="403">
import { useRouter } from "vue-router";

const router = useRouter();
</script>

<template>
  <div class="not-container">
    <img src="@/assets/images/403.png" class="not-img" alt="403" />
    <div class="not-detail">
      <div class="code">403</div>
      <div class="message">抱歉，您无权访问该页面</div>
      <el-button type="primary" @click="router.back">返回上一页</el-button>
    </div>
  </div>
</template>

<style scoped lang="less">
@import url("./index.less");
</style>
