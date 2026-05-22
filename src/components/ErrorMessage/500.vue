<script setup lang="ts" name="500">
import { useRouter } from "vue-router";

const router = useRouter();
</script>

<template>
  <div class="not-container">
    <img src="@/assets/images/500.png" class="not-img" alt="500" />
    <div class="not-detail">
      <div class="code">500</div>
      <div class="message">抱歉，服务暂时不可用</div>
      <el-button type="primary" @click="router.back">返回上一页</el-button>
    </div>
  </div>
</template>

<style scoped lang="less">
@import url("./index.less");
</style>
