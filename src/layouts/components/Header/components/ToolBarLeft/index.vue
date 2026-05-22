<script setup lang="ts">
import Breadcrumb from "./components/Breadcrumb/index.vue";
import Collapse from "./components/Collapse/index.vue";
import SearchMenu from "./components/SearchMenu/index.vue";
</script>

<template>
  <div class="tool-bar-lf">
    <Collapse />
    <SearchMenu />
    <Breadcrumb />
  </div>
</template>

<style scoped lang="less">
.tool-bar-lf {
  display: flex;
  align-items: center;
  gap: 16px;
  min-width: 0;

  > :last-child {
    flex: 1;
    min-width: 0;
  }
}
</style>
