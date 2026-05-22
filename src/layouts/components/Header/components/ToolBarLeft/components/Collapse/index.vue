<script setup lang="ts">
import { useGlobalStore } from "@/stores/modules/global";

const $globalStore = useGlobalStore();

/** @description 切换侧边栏折叠状态 */
const changeCollapse = () => $globalStore.setCollapse(!$globalStore.isCollapse);
</script>

<template>
  <el-icon class="collapse-icon" @click="changeCollapse">
    <component :is="$globalStore.isCollapse ? 'expand' : 'fold'"></component>
  </el-icon>
</template>

<style scoped lang="less">
.collapse-icon {
  margin-right: 20px;
  color: var(--el-header-text-color);
  font-size: 22px;
  cursor: pointer;
}
</style>
