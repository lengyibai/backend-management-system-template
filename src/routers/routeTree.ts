import type { RouteRecordRaw } from "vue-router";

import routeTree from "@/routers/tree.json";

interface RouteTreeMetaInput {
  /** 图标名称 */
  icon?: string;
  /** 标题 */
  title?: string;
  /** 激活菜单路径 */
  activeMenu?: string;
  /** 外链地址 */
  isLink?: string;
  /** 是否隐藏 */
  isHide?: boolean;
  /** 是否为全屏页面 */
  isFull?: boolean;
  /** 是否固定标签页 */
  isAffix?: boolean;
}

interface RouteTreeItem {
  /** 路由路径 */
  path: string;
  /** 路由名称 */
  name: string;
  /** 路由组件 */
  component?: string;
  /** 重定向地址 */
  redirect?: string;
  /** 路由元信息 */
  meta?: RouteTreeMetaInput;
  /** 子级菜单 */
  children?: RouteTreeItem[];
}

const viewModules = import.meta.glob("@/views/**/*.vue");

const defaultRouteMeta: Menu.MetaProps = {
  icon: "",
  title: "",
  isLink: "",
  isHide: false,
  isFull: false,
  isAffix: false,
};

/** @description 规范化路由元信息 */
const normalizeRouteMeta = (meta?: RouteTreeMetaInput): Menu.MetaProps => {
  return {
    ...defaultRouteMeta,
    ...meta,
  };
};

/** @description 解析页面组件 */
const resolveViewComponent = (component?: string) => {
  if (!component) return undefined;
  const viewComponent = viewModules[`/src/views${component}.vue`];
  if (!viewComponent) {
    console.warn(`未找到路由组件: ${component}`);
    return undefined;
  }
  return viewComponent;
};

/** @description 将 JSON 节点转换为路由记录 */
const buildRouteRecord = (routeItem: RouteTreeItem): RouteRecordRaw => {
  const children = routeItem.children?.map(buildRouteRecord) ?? [];
  const routeRecord: RouteRecordRaw = {
    path: routeItem.path,
    name: routeItem.name,
    redirect: routeItem.redirect,
    meta: normalizeRouteMeta(routeItem.meta),
  };
  const component = resolveViewComponent(routeItem.component);
  if (component) {
    routeRecord.component = component;
  }
  if (children.length) {
    routeRecord.children = children;
  }
  return routeRecord;
};

/** @description 将 JSON 节点转换为菜单配置 */
const buildMenuOption = (routeItem: RouteTreeItem): Menu.MenuOptions => {
  const children = routeItem.children?.map(buildMenuOption) ?? [];
  return {
    path: routeItem.path,
    name: routeItem.name,
    component: resolveViewComponent(routeItem.component),
    redirect: routeItem.redirect,
    meta: normalizeRouteMeta(routeItem.meta),
    children: children.length ? children : undefined,
  };
};

const routeTreeList = routeTree as RouteTreeItem[];

/** @description 布局业务路由列表 */
export const LAYOUT_ROUTE_CHILDREN = routeTreeList.map(buildRouteRecord);

/** @description 布局菜单列表 */
export const LAYOUT_MENU_LIST = routeTreeList.map(buildMenuOption);
