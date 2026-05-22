import "@/styles/index.less";
import "element-plus/dist/index.css";
import "element-plus/theme-chalk/dark/css-vars.css";
import { createApp } from "vue";
import * as Icons from "@element-plus/icons-vue";
import ElementPlus from "element-plus";

import App from "./App.vue";

import { useGlobalStore } from "@/stores/modules/global";
import { useRouterStore } from "@/stores/modules/router";
import directives from "@/directives/index";
import pinia from "@/stores";
import router from "@/routers";

const app = createApp(App);

//注册 Element 图标组件
Object.keys(Icons).forEach((key) => {
  app.component(key, Icons[key as keyof typeof Icons]);
});

app.use(ElementPlus).use(directives).use(router).use(pinia);

const $globalStore = useGlobalStore(pinia);
const $routerStore = useRouterStore(pinia);

$globalStore.initTheme();
$routerStore.initStaticRouteList();
app.mount("#app");
