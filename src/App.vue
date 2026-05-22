<script setup lang="ts">
import { reactive, computed } from "vue";
import { ElConfigProvider } from "element-plus";
import zhCn from "element-plus/es/locale/lang/zh-cn";

import { useGlobalStore } from "@/stores/modules/global";

const $globalStore = useGlobalStore();

//Element 组件尺寸配置
const assemblySize = computed(() => $globalStore.assemblySize);

//Element 按钮配置
const buttonConfig = reactive({ autoInsertSpace: false });
</script>

<template>
  <el-config-provider :locale="zhCn" :size="assemblySize" :button="buttonConfig">
    <router-view></router-view>
  </el-config-provider>
</template>
