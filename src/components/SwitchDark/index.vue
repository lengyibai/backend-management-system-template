<script setup lang="ts" name="SwitchDark">
import { Sunny, Moon } from "@element-plus/icons-vue";

import { useTheme } from "@/hooks/useTheme";
import { useGlobalStore } from "@/stores/modules/global";

const { switchDark } = useTheme();
const $globalStore = useGlobalStore();

/** @description 处理主题切换 */
const handleSwitchDark = (value: string | number | boolean) => {
  if (typeof value !== "boolean") return;
  switchDark(value);
};
</script>

<template>
  <el-switch
    v-model="$globalStore.isDark"
    inline-prompt
    :active-icon="Sunny"
    :inactive-icon="Moon"
    @change="handleSwitchDark"
  />
</template>
