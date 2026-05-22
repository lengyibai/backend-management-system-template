import { defineStore } from "pinia";
import { ref } from "vue";

import { TabsMenuProps } from "@/stores/interface";
import router from "@/routers";
import { getUrlWithParams } from "@/utils";

/** @description 标签页状态仓库 */
export const useTabsStore = defineStore("geeker-tabs", () => {
  /** 标签页菜单列表 */
  const tabsMenuList = ref<TabsMenuProps[]>([]);

  /** @description 添加标签页 */
  const addTabs = (tabItem: TabsMenuProps) => {
    if (tabsMenuList.value.every((item) => item.path !== tabItem.path)) {
      tabsMenuList.value.push(tabItem);
    }
  };

  /** @description 移除标签页 */
  const removeTabs = (tabPath: string, isCurrent: boolean = true) => {
    if (isCurrent) {
      tabsMenuList.value.forEach((item, index) => {
        if (item.path !== tabPath) return;
        const nextTab = tabsMenuList.value[index + 1] || tabsMenuList.value[index - 1];
        if (!nextTab) return;
        router.push(nextTab.path);
      });
    }
    //更新标签页列表
    tabsMenuList.value = tabsMenuList.value.filter((item) => item.path !== tabPath);
  };

  /** @description 关闭指定方向的标签页 */
  const closeTabsOnSide = (path: string, type: "left" | "right") => {
    const currentIndex = tabsMenuList.value.findIndex((item) => item.path === path);
    if (currentIndex !== -1) {
      const range = type === "left" ? [0, currentIndex] : [currentIndex + 1, tabsMenuList.value.length];
      tabsMenuList.value = tabsMenuList.value.filter((item, index) => {
        return index < range[0] || index >= range[1] || !item.close;
      });
    }
  };

  /** @description 关闭多个标签页 */
  const closeMultipleTab = (tabsMenuValue?: string) => {
    tabsMenuList.value = tabsMenuList.value.filter((item) => {
      return item.path === tabsMenuValue || !item.close;
    });
  };

  /** @description 设置标签页列表 */
  const setTabs = (tabsMenuListValue: TabsMenuProps[]) => {
    tabsMenuList.value = tabsMenuListValue;
  };

  /** @description 更新当前标签页标题 */
  const setTabsTitle = (title: string) => {
    tabsMenuList.value.forEach((item) => {
      if (item.path === getUrlWithParams()) item.title = title;
    });
  };

  return { tabsMenuList, addTabs, removeTabs, closeTabsOnSide, closeMultipleTab, setTabs, setTabsTitle };
});
