<script setup lang="ts">
import { computed } from "vue";

import Avatar from "./components/Avatar/index.vue";
import SettingsPanel from "./components/SettingsPanel/index.vue";
import { useUserStore } from "@/stores/modules/user";

const $userStore = useUserStore();
const username = computed(() => $userStore.userInfo.name);
</script>

<template>
  <div class="tool-bar-ri">
    <div class="header-icon">
      <SettingsPanel />
    </div>
    <span class="username">{{ username }}</span>
    <Avatar />
  </div>
</template>

<style scoped lang="less">
.tool-bar-ri {
  display: flex;
  align-items: center;
  padding-right: 12px;

  .header-icon {
    display: flex;
    align-items: center;

    & > * {
      margin-left: 16px;
      color: var(--el-header-text-color);
    }
  }

  .username {
    margin: 0 16px;
    color: var(--el-header-text-color);
    font-size: 15px;
  }
}
</style>
