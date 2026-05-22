import { createRouter, createWebHashHistory } from "vue-router";
import NProgress from "nprogress";
import "nprogress/nprogress.css";

import { useUserStore } from "@/stores/modules/user";
import { ROUTE_PATH, ROUTES } from "@/routers/routes";

NProgress.configure({
  easing: "ease",
  speed: 500,
  showSpinner: true,
  trickleSpeed: 200,
  minimum: 0.3,
});

const router = createRouter({
  history: createWebHashHistory(),
  routes: ROUTES,
  scrollBehavior: () => ({ left: 0, top: 0 }),
});

/**
 * @description 路由拦截 beforeEach
 * */
router.beforeEach(async (to, from, next) => {
  const $userStore = useUserStore();

  //启动页面切换进度条
  NProgress.start();

  //访问登录页时，已登录用户保持在当前页面
  if (to.path.toLocaleLowerCase() === ROUTE_PATH.LOGIN) {
    if ($userStore.token) return next(from.fullPath);
    return next();
  }

  //白名单页面直接放行
  if (["/500"].includes(to.path)) return next();

  //未登录时重定向到登录页
  if (!$userStore.token) return next({ path: ROUTE_PATH.LOGIN, replace: true });

  //其余情况正常放行
  next();
});

/**
 * @description 路由跳转错误
 * */
router.onError((error) => {
  NProgress.done();
  console.warn("路由错误", error.message);
});

/**
 * @description 路由跳转结束
 * */
router.afterEach((to) => {
  const title = import.meta.env.VITE_GLOB_APP_TITLE;
  document.title = to.meta.title ? `${to.meta.title} - ${title}` : title;
  NProgress.done();
});

export default router;
