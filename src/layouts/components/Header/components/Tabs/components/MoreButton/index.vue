<script setup lang="ts">
import { inject, nextTick, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { CircleClose, DArrowLeft, DArrowRight, FolderDelete, Refresh, Remove } from "@element-plus/icons-vue";

import { useTabsStore } from "@/stores/modules/tabs";
import { ROUTE_PATH } from "@/routers/routes";

const route = useRoute();
const router = useRouter();
const $tabsStore = useTabsStore();
/** 控制更多菜单箭头展开状态 */
const isDropdownOpen = ref(false);

const refreshCurrentPage: Function = inject("refresh") as Function;
/*同步下拉菜单显隐状态*/
const handleVisibleChange = (visible: boolean) => {
  isDropdownOpen.value = visible;
};

/** @description 刷新当前页面组件 */
const refresh = () => {
  setTimeout(() => {
    refreshCurrentPage(false);
    nextTick(() => {
      refreshCurrentPage(true);
    });
  }, 0);
};

/** @description 关闭当前标签页 */
const closeCurrentTab = () => {
  if (route.meta.isAffix) return;
  $tabsStore.removeTabs(route.fullPath);
};

/** @description 关闭全部标签页并返回首页 */
const closeAllTab = () => {
  $tabsStore.closeMultipleTab();
  router.push(ROUTE_PATH.HOME);
};
</script>

<template>
  <el-dropdown trigger="click" @visible-change="handleVisibleChange">
    <div class="more-button">
      <i class="iconfont icon-xiala" :class="{ 'is-open': isDropdownOpen }"></i>
    </div>
    <template #dropdown>
      <el-dropdown-menu>
        <el-dropdown-item @click="refresh">
          <el-icon><Refresh /></el-icon>刷新
        </el-dropdown-item>
        <el-dropdown-item divided @click="closeCurrentTab">
          <el-icon><Remove /></el-icon>关闭当前
        </el-dropdown-item>
        <el-dropdown-item @click="$tabsStore.closeTabsOnSide(route.fullPath, 'left')">
          <el-icon><DArrowLeft /></el-icon>关闭左侧
        </el-dropdown-item>
        <el-dropdown-item @click="$tabsStore.closeTabsOnSide(route.fullPath, 'right')">
          <el-icon><DArrowRight /></el-icon>关闭右侧
        </el-dropdown-item>
        <el-dropdown-item divided @click="$tabsStore.closeMultipleTab(route.fullPath)">
          <el-icon><CircleClose /></el-icon>关闭其它
        </el-dropdown-item>
        <el-dropdown-item @click="closeAllTab">
          <el-icon><FolderDelete /></el-icon>关闭所有
        </el-dropdown-item>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
</template>

<style scoped lang="less">
.more-button {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  width: 28px;
  height: 28px;
  border-radius: var(--control-radius);
  cursor: pointer;

  .iconfont {
    font-size: 12px;
    transition: transform 0.2s ease;

    &.is-open {
      transform: rotate(180deg);
    }
  }
}
</style>
