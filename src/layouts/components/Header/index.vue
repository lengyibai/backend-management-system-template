<script setup lang="ts">
import ToolBarLeft from "./components/ToolBarLeft/index.vue";
import ToolBarRight from "./components/ToolBarRight/index.vue";
import Tabs from "./components/Tabs/index.vue";
</script>

<template>
  <div class="header">
    <div class="header-top">
      <ToolBarLeft />
      <ToolBarRight />
    </div>
    <Tabs />
  </div>
</template>

<style scoped lang="less">
@import url("./index.less");
</style>
