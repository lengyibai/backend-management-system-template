import { defineStore } from "pinia";
import { computed, ref } from "vue";

import { getAllBreadcrumbList, getFlatMenuList, getShowMenuList } from "@/utils";
import { LAYOUT_MENU_LIST } from "@/routers/routeTree";

/** @description 路由状态仓库 */
export const useRouterStore = defineStore("geeker-router", () => {
  /** 权限菜单列表 */
  const authMenuList = ref<Menu.MenuOptions[]>([]);

  const flatMenuListGet = computed(() => getFlatMenuList(authMenuList.value));
  const flatRouteListGet = computed(() => getFlatMenuList(authMenuList.value));
  const showMenuListGet = computed(() => getShowMenuList(authMenuList.value));
  const breadcrumbListGet = computed(() => getAllBreadcrumbList(authMenuList.value));

  /** @description 设置路由菜单列表 */
  const setRouteList = (menuList: Menu.MenuOptions[]) => {
    authMenuList.value = menuList;
  };

  /** @description 初始化静态路由菜单 */
  const initStaticRouteList = () => {
    authMenuList.value = LAYOUT_MENU_LIST;
  };

  /** @description 清空路由菜单列表 */
  const clearRouteList = () => {
    authMenuList.value = [];
  };

  return {
    authMenuList,
    flatMenuListGet,
    flatRouteListGet,
    showMenuListGet,
    breadcrumbListGet,
    setRouteList,
    initStaticRouteList,
    clearRouteList,
  };
});
