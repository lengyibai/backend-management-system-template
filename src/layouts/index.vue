<script setup lang="ts" name="layout">
import { provide, ref } from "vue";

import Sidebar from "./components/Sidebar/index.vue";
import Header from "./components/Header/index.vue";
import Main from "./components/Main/index.vue";
import Footer from "./components/Footer/index.vue";

/** 控制主内容区刷新挂载状态 */
const isRouterAlive = ref(true);

const refresh = (visible: boolean) => {
  isRouterAlive.value = visible;
};

provide("refresh", refresh);
</script>

<template>
  <div class="layout-container">
    <Sidebar />

    <div class="right">
      <Header />

      <el-scrollbar class="main-scroll">
        <Main v-if="isRouterAlive" />
      </el-scrollbar>

      <Footer />
    </div>
  </div>
</template>

<style scoped lang="less">
@import url("./index.less");
</style>
