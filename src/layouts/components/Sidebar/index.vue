<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from "vue";
import { useRoute } from "vue-router";

import SideItem from "./components/SideItem/index.vue";
import {
  resolveMenuIndexesToClose,
  resolveOpenedMenuIndexesOnClose,
  resolveOpenedMenuIndexesOnOpen,
} from "./sidebarMenuHelper";

import { useGlobalStore } from "@/stores/modules/global";
import { useRouterStore } from "@/stores/modules/router";

const title = import.meta.env.VITE_GLOB_APP_TITLE;

const route = useRoute();
const $globalStore = useGlobalStore();
const $routerStore = useRouterStore();

const isCollapse = computed(() => $globalStore.isCollapse);
const menuList = computed(() => $routerStore.showMenuListGet);
const activeMenu = computed(() => (route.meta.activeMenu ? route.meta.activeMenu : route.path) as string);

/** 菜单实例 */
const menuRef = ref<{
  close: (index: string) => void;
  updateActiveIndex: (index: string) => void;
}>();
/** 当前展开的菜单索引列表 */
const openedMenuIndexList = ref<string[]>([]);

const handleMenuClose = (_index: string, indexPath: string[]) => {
  const nextOpenedMenuIndexList = resolveOpenedMenuIndexesOnClose(indexPath);
  const closeIndexList = resolveMenuIndexesToClose(openedMenuIndexList.value, nextOpenedMenuIndexList);
  openedMenuIndexList.value = nextOpenedMenuIndexList;
  closeIndexList.forEach((closeIndex) => {
    menuRef.value?.close(closeIndex);
  });
};

const handleMenuOpen = (_index: string, indexPath: string[]) => {
  const nextOpenedMenuIndexList = resolveOpenedMenuIndexesOnOpen(indexPath);
  const closeIndexList = resolveMenuIndexesToClose(openedMenuIndexList.value, nextOpenedMenuIndexList);
  openedMenuIndexList.value = nextOpenedMenuIndexList;
  nextTick(() => {
    closeIndexList.forEach((closeIndex) => {
      menuRef.value?.close(closeIndex);
    });
  });
};

const syncActiveMenu = () => {
  menuRef.value?.updateActiveIndex(activeMenu.value);
};

onMounted(() => {
  syncActiveMenu();
});

watch(activeMenu, syncActiveMenu);
watch(menuList, syncActiveMenu);
</script>

<template>
  <div class="sidebar" :style="{ width: isCollapse ? '65px' : '210px' }">
    <div class="logo">
      <img class="logo-img" src="@/assets/images/logo.svg" alt="logo" />
      <span v-show="!isCollapse" class="logo-text">{{ title }}</span>
    </div>
    <el-scrollbar>
      <el-menu
        ref="menuRef"
        :collapse="isCollapse"
        :collapse-transition="false"
        :unique-opened="true"
        :router="false"
        @open="handleMenuOpen"
        @close="handleMenuClose"
      >
        <SideItem :menu-list="menuList" />
      </el-menu>
    </el-scrollbar>
  </div>
</template>

<style scoped lang="less">
@import url("./index.less");
</style>
