<script setup lang="ts">
import { computed, ref } from "vue";
import { Check, Close } from "@element-plus/icons-vue";
import { FiSettings } from "vue-icons-plus/fi";

import { useGlobalStore } from "@/stores/modules/global";

const visible = ref(false);
const $globalStore = useGlobalStore();
const colorPresets = ["#00a76f", "#22c55e", "#0ea5e9", "#2563eb", "#f59e0b", "#ef4444", "#7c3aed"];
const darkMode = computed({
  get: () => $globalStore.isDark,
  set: (value) => {
    $globalStore.setTheme(value);
  },
});

const themeColor = computed<string | null>({
  get: () => $globalStore.themeColor,
  set: (value) => {
    if (value) $globalStore.setThemeColor(value);
  },
});

/** @description 打开界面设置面板 */
const openPanel = () => {
  visible.value = true;
};

/** @description 关闭界面设置面板 */
const closePanel = () => {
  visible.value = false;
};

/** @description 更新主题色 */
const updateThemeColor = (value?: string | null) => {
  if (!value) return;
  $globalStore.setThemeColor(value);
};

/** @description 选择预设主题色 */
const selectPresetColor = (value: string) => {
  $globalStore.setThemeColor(value);
};
</script>

<template>
  <div class="settings-panel">
    <FiSettings class="settings-icon" @click="openPanel" />

    <el-drawer
      v-model="visible"
      class="appearance-drawer"
      append-to-body
      :show-close="false"
      :with-header="false"
      size="400px"
    >
      <div class="settings-drawer">
        <div class="drawer-head">
          <div class="drawer-title">
            <div class="title-main">界面设置</div>
            <div class="title-sub">调整主题色和深色模式。</div>
          </div>
          <button type="button" class="close-button" @click="closePanel">
            <el-icon><Close /></el-icon>
          </button>
        </div>

        <div class="settings-block">
          <div class="section-head">
            <div class="section-title">主题色</div>
            <div class="section-desc">调整按钮、激活态、标签高亮和全局强调色。</div>
          </div>
          <div class="preset-row">
            <button
              v-for="color in colorPresets"
              :key="color"
              type="button"
              class="color-swatch"
              :class="{ 'is-active': themeColor === color }"
              :style="{ backgroundColor: color }"
              @click="selectPresetColor(color)"
            >
              <el-icon v-if="themeColor === color"><Check /></el-icon>
            </button>
          </div>
          <div class="color-field">
            <div>
              <strong>自定义颜色</strong>
              <span>{{ themeColor?.toUpperCase() }}</span>
            </div>
            <el-color-picker
              v-model="themeColor"
              color-format="hex"
              :predefine="colorPresets"
              @change="updateThemeColor"
            />
          </div>
        </div>

        <div class="settings-block">
          <div class="switch-row">
            <div class="section-head">
              <div class="section-title">深色模式</div>
              <div class="section-desc">切换界面明暗主题。</div>
            </div>
            <el-switch v-model="darkMode" />
          </div>
        </div>
      </div>
    </el-drawer>
  </div>
</template>

<style scoped lang="less">
.settings-panel {
  display: flex;
  width: 100%;
  height: 100%;
}

.settings-icon {
  flex-shrink: 0;
  width: 18px;
  height: 18px;
}

.settings-drawer {
  display: flex;
  flex-direction: column;
  gap: 24px;
  height: 100%;
}

.drawer-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
}

.drawer-title {
  display: flex;
  flex-direction: column;
  gap: 6px;

  .title-main,
  .title-sub {
    margin: 0;
  }

  .title-main {
    font-size: 20px;
    font-weight: bold;
  }
}

.close-button {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  width: 36px;
  height: 36px;
  border: 2px solid var(--el-border-color);
  border-radius: var(--control-radius);
  background: var(--el-bg-color);
  cursor: pointer;
}

.settings-block {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.section-head {
  .section-title,
  .section-desc {
    margin: 0;
  }

  .section-title {
    font-size: 16px;
    font-weight: bold;
  }
}

.switch-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

.preset-row {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 10px;
}

.color-swatch {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  border: none;
  border-radius: 14px;
  aspect-ratio: 1;
  color: #fff;
  cursor: pointer;

  &.is-active {
    box-shadow:
      0 0 0 2px var(--el-bg-color),
      0 0 0 4px var(--primary-border);
  }
}

.color-field {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

:deep(.appearance-drawer .el-drawer__body) {
  overflow: auto;
  padding: 0;
}
</style>
