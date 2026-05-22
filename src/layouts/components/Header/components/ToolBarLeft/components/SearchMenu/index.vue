<script setup lang="ts">
import { computed, ref } from "vue";
import { Search } from "@element-plus/icons-vue";
import { useRouter } from "vue-router";

import { useRouterStore } from "@/stores/modules/router";

interface SearchMenuOption extends Menu.MenuOptions {
  /** 选项展示文案 */
  label: string;
}

const router = useRouter();
const $routerStore = useRouterStore();

/** 搜索框当前选中路径 */
const searchValue = ref("");
/** 搜索框输入关键字 */
const searchKeyword = ref("");

const menuList = computed<SearchMenuOption[]>(() =>
  $routerStore.flatMenuListGet
    .filter((item) => !item.meta.isHide)
    .map((item) => ({
      ...item,
      label: `${item.meta.title} ${item.path}`,
    })),
);

const filteredMenuList = computed(() => {
  if (!searchKeyword.value) return menuList.value;
  const currentKeyword = searchKeyword.value.toLowerCase();
  return menuList.value.filter(
    (item) =>
      item.meta.title.toLowerCase().includes(currentKeyword) || item.path.toLowerCase().includes(currentKeyword),
  );
});

/*同步下拉输入关键字*/
const handleFilterMenu = (keyword: string) => {
  searchKeyword.value = keyword;
};

/** @description 选择菜单后立即跳转 */
const handleSelectMenu = (path: string) => {
  const menu = menuList.value.find((item) => item.path === path);
  if (!menu) return;
  if (menu.meta.isLink) window.open(menu.meta.isLink, "_blank");
  else router.push(menu.path);
  searchValue.value = "";
  searchKeyword.value = "";
};
</script>

<template>
  <div class="search-menu">
    <el-select
      v-model="searchValue"
      class="menu-select"
      clearable
      filterable
      default-first-option
      placeholder="搜索菜单或路径"
      :filter-method="handleFilterMenu"
      @change="handleSelectMenu"
    >
      <template #prefix>
        <el-icon class="search-icon">
          <Search />
        </el-icon>
      </template>

      <!--菜单搜索结果需同时展示名称和路径，便于区分同名菜单-->
      <el-option v-for="item in filteredMenuList" :key="item.path" :label="item.label" :value="item.path">
        <div class="menu-option">
          <div class="menu-info">
            <el-icon class="menu-icon">
              <component :is="item.meta.icon"></component>
            </el-icon>
            <span class="menu-title">{{ item.meta.title }}</span>
          </div>
          <span class="menu-path">{{ item.path }}</span>
        </div>
      </el-option>
    </el-select>
  </div>
</template>

<style scoped lang="less">
.search-menu {
  flex: 0 1 320px;
  min-width: 180px;

  .menu-select {
    width: 100%;
  }

  .search-icon {
    color: var(--el-text-color-secondary);
  }

  :deep(.el-select__wrapper) {
    min-height: 36px;
    border-radius: 18px;
  }

  :deep(.el-select-dropdown__item) {
    padding: 0;
  }

  .menu-option {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    width: 100%;
    padding: 0 16px;

    .menu-info {
      display: flex;
      align-items: center;
      overflow: hidden;
      min-width: 0;
      gap: 8px;
    }

    .menu-icon {
      flex-shrink: 0;
      font-size: 16px;
    }

    .menu-title {
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .menu-path {
      flex-shrink: 0;
      color: var(--el-text-color-secondary);
      font-size: 12px;
    }
  }
}
</style>
