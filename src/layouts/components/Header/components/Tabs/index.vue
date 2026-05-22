<script setup lang="ts">
import { Close } from "@element-plus/icons-vue";
import Sortable from "sortablejs";
import { computed, onMounted, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";

import MoreButton from "./components/MoreButton/index.vue";

import { useRouterStore } from "@/stores/modules/router";
import { useTabsStore } from "@/stores/modules/tabs";

const route = useRoute();
const router = useRouter();
const $tabsStore = useTabsStore();
const $routerStore = useRouterStore();
/** 标签栏导航容器 */
const tabsNavRef = ref<HTMLElement>();
const tabsMenuValue = ref(route.path);
const tabsMenuList = computed(() => $tabsStore.tabsMenuList);

onMounted(() => {
  tabsDrop();
  initTabs();
});

watch(
  () => route.fullPath,
  () => {
    if (route.meta.isFull) return;
    tabsMenuValue.value = route.fullPath;
    const tabsParams = {
      icon: route.meta.icon as string,
      title: route.meta.title as string,
      path: route.fullPath,
      name: route.name as string,
      close: !route.meta.isAffix,
    };
    $tabsStore.addTabs(tabsParams);
  },
  { immediate: true },
);

/** @description 初始化固定标签页 */
const initTabs = () => {
  $routerStore.flatMenuListGet.forEach((item) => {
    if (item.meta.isAffix && !item.meta.isHide && !item.meta.isFull) {
      const tabsParams = {
        icon: item.meta.icon,
        title: item.meta.title,
        path: item.path,
        name: item.name,
        close: !item.meta.isAffix,
      };
      $tabsStore.addTabs(tabsParams);
    }
  });
};

/** @description 初始化标签拖拽排序 */
const tabsDrop = () => {
  if (!tabsNavRef.value) return;
  Sortable.create(tabsNavRef.value, {
    draggable: ".tabs-item",
    animation: 300,
    onEnd({ newIndex, oldIndex }) {
      const tabsList = [...$tabsStore.tabsMenuList];
      const currRow = tabsList.splice(oldIndex as number, 1)[0];
      tabsList.splice(newIndex as number, 0, currRow);
      $tabsStore.setTabs(tabsList);
    },
  });
};

/** @description 切换标签页 */
const tabClick = (fullPath: string) => {
  router.push(fullPath);
};

/** @description 关闭单个标签页 */
const tabRemove = (fullPath: string) => {
  $tabsStore.removeTabs(fullPath, fullPath === route.fullPath);
};
</script>

<template>
  <div v-show="tabsMenuList.length" class="tabs-box">
    <div ref="tabsNavRef" class="tabs-nav">
      <div
        v-for="item in tabsMenuList"
        :key="item.path"
        class="tabs-item"
        :class="{ 'is-active': tabsMenuValue === item.path }"
        @click="tabClick(item.path)"
      >
        <el-icon v-if="item.icon" class="tabs-icon">
          <component :is="item.icon"></component>
        </el-icon>
        <span class="tabs-title">{{ item.title }}</span>
        <el-icon v-if="item.close" class="tabs-close" @click.stop="tabRemove(item.path)">
          <Close />
        </el-icon>
      </div>
    </div>
    <MoreButton />
  </div>
</template>

<style scoped lang="less">
@import url("./index.less");
</style>
