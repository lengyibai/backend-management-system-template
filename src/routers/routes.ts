import { RouteRecordRaw } from "vue-router";

import { LAYOUT_ROUTE_CHILDREN } from "@/routers/routeTree";

/** @description 路由路径常量 */
export const ROUTE_PATH = {
  /** 首页 */
  HOME: "/home",
  /** 登录页 */
  LOGIN: "/login",
};

/** @description 静态路由配置 */
export const ROUTES: RouteRecordRaw[] = [
  {
    path: "/",
    redirect: ROUTE_PATH.HOME,
  },
  {
    path: ROUTE_PATH.LOGIN,
    name: "login",
    component: () => import("@/views/login/index.vue"),
    meta: {
      title: "登录",
    },
  },
  {
    path: "/layout",
    name: "layout",
    component: () => import("@/layouts/index.vue"),
    redirect: ROUTE_PATH.HOME,
    children: LAYOUT_ROUTE_CHILDREN,
  },
  {
    path: "/403",
    name: "403",
    component: () => import("@/components/ErrorMessage/403.vue"),
    meta: {
      title: "403页面",
    },
  },
  {
    path: "/404",
    name: "404",
    component: () => import("@/components/ErrorMessage/404.vue"),
    meta: {
      title: "404页面",
    },
  },
  {
    path: "/500",
    name: "500",
    component: () => import("@/components/ErrorMessage/500.vue"),
    meta: {
      title: "500页面",
    },
  },
  {
    path: "/:pathMatch(.*)*",
    component: () => import("@/components/ErrorMessage/404.vue"),
  },
];
