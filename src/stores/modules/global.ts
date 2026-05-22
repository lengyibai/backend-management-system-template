import { defineStore } from "pinia";
import { ref } from "vue";

const DEFAULT_THEME_COLOR = "#00a76f";
const OFF_WHITE_HEX = "#f7f9fc";
const OFF_BLACK_HEX = "#111827";
const GLOBAL_THEME_STORAGE_KEY = "geeker-global-appearance";
const DEFAULT_LAYOUT_RADII = [8, 12, 16, 20] as const;
const DEFAULT_CONTROL_RADII = [8, 10, 12, 14] as const;

/** @description 规范化十六进制颜色值 */
const normalizeHexColor = (value?: string) => {
  if (!value) return DEFAULT_THEME_COLOR;

  let normalized = value.trim().toLowerCase();
  if (!normalized.startsWith("#")) normalized = `#${normalized}`;

  if (/^#([0-9a-f]{3})$/i.test(normalized)) {
    normalized = `#${normalized
      .slice(1)
      .split("")
      .map((item) => item.repeat(2))
      .join("")}`;
  }

  return /^#([0-9a-f]{6})$/i.test(normalized) ? normalized : DEFAULT_THEME_COLOR;
};

/** @description 限制颜色通道取值范围 */
const clamp = (value: number, min = 0, max = 255) => Math.min(max, Math.max(min, value));

/** @description 将十六进制颜色转换为 RGB */
const hexToRgb = (hex: string) => {
  const normalized = normalizeHexColor(hex).replace("#", "");
  return {
    r: Number.parseInt(normalized.slice(0, 2), 16),
    g: Number.parseInt(normalized.slice(2, 4), 16),
    b: Number.parseInt(normalized.slice(4, 6), 16),
  };
};

/** @description 将 RGB 颜色转换为十六进制 */
const rgbToHex = ({ r, g, b }: { r: number; g: number; b: number }) =>
  `#${[r, g, b].map((value) => clamp(Math.round(value)).toString(16).padStart(2, "0")).join("")}`;

/** @description 按权重混合两种颜色 */
const mixColor = (source: string, target: string, weight: number) => {
  const start = hexToRgb(source);
  const end = hexToRgb(target);

  return rgbToHex({
    r: start.r + (end.r - start.r) * weight,
    g: start.g + (end.g - start.g) * weight,
    b: start.b + (end.b - start.b) * weight,
  });
};

/** @description 将十六进制颜色转换为带透明度的 RGB */
const toRgba = (hex: string, alpha: number) => {
  const { r, g, b } = hexToRgb(hex);
  return `rgb(${r} ${g} ${b} / ${alpha})`;
};

/** @description 设置根节点 CSS 变量 */
const applyCssVar = (name: string, value: string) => {
  document.documentElement.style.setProperty(name, value);
};

/** @description 读取本地持久化主题配置 */
const loadPersistedAppearance = () => {
  try {
    const raw = localStorage.getItem(GLOBAL_THEME_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as Partial<{
      isDark: boolean;
      themeColor: string;
    }>;
  } catch {
    return null;
  }
};

/** @description 持久化主题配置 */
const persistAppearance = (state: { isDark: boolean; themeColor: string }) => {
  localStorage.setItem(GLOBAL_THEME_STORAGE_KEY, JSON.stringify(state));
};

/** @description 应用主题衍生颜色 */
const applyAccentColor = (hex: string, dark: boolean) => {
  const primary = normalizeHexColor(hex);
  const primarySoft = mixColor(primary, OFF_WHITE_HEX, 0.45);
  const primaryLight = mixColor(primary, OFF_WHITE_HEX, 0.78);
  const accent = mixColor(primary, OFF_BLACK_HEX, 0.28);
  const accentStrong = mixColor(primary, OFF_BLACK_HEX, 0.48);
  const primaryLight3 = dark ? mixColor(primary, OFF_WHITE_HEX, 0.22) : mixColor(primary, OFF_WHITE_HEX, 0.32);
  const primaryLight5 = dark ? mixColor(primary, OFF_WHITE_HEX, 0.34) : mixColor(primary, OFF_WHITE_HEX, 0.55);
  const primaryLight8 = dark ? toRgba(primary, 0.16) : mixColor(primary, OFF_WHITE_HEX, 0.78);
  const primaryLight9 = dark ? toRgba(primary, 0.12) : mixColor(primary, OFF_WHITE_HEX, 0.9);

  applyCssVar("--primary-100", primary);
  applyCssVar("--primary-200", primarySoft);
  applyCssVar("--primary-300", primaryLight);
  applyCssVar("--accent-100", accent);
  applyCssVar("--accent-200", accentStrong);
  applyCssVar("--primary-lighter", primaryLight);
  applyCssVar("--primary-border", toRgba(primary, dark ? 0.28 : 0.22));
  applyCssVar("--action-hover", toRgba(primary, dark ? 0.12 : 0.08));
  applyCssVar("--nav-item-root-active-bg", toRgba(primary, dark ? 0.16 : 0.08));
  applyCssVar("--nav-item-sub-active-bg", toRgba(primary, dark ? 0.12 : 0.06));
  applyCssVar("--action-focus", toRgba(primary, 0.24));
  applyCssVar("--action-selected", toRgba(primary, dark ? 0.16 : 0.14));
  applyCssVar("--bg-button", dark ? toRgba(primary, 0.14) : mixColor(primary, OFF_WHITE_HEX, 0.9));
  applyCssVar("--select-icon-hover", dark ? primarySoft : accent);
  applyCssVar("--select-tag-background", dark ? toRgba(primary, 0.18) : mixColor(primary, OFF_WHITE_HEX, 0.88));
  applyCssVar("--select-tag-text", dark ? primarySoft : accent);
  applyCssVar("--theme-font-color-two", dark ? primarySoft : primary);
  applyCssVar("--primary-light-3", primaryLight3);
  applyCssVar("--primary-light-5", primaryLight5);
  applyCssVar("--primary-light-8", primaryLight8);
  applyCssVar("--primary-light-9", primaryLight9);

  applyCssVar("--el-color-primary", primary);
  applyCssVar("--el-color-primary-light-3", primaryLight3);
  applyCssVar("--el-color-primary-light-5", primaryLight5);
  applyCssVar("--el-color-primary-light-8", primaryLight8);
  applyCssVar("--el-color-primary-light-9", primaryLight9);
};

/** @description 应用圆角变量 */
const applyRadiusVars = () => {
  const [radius, radius2, radius3, radius4] = DEFAULT_LAYOUT_RADII;
  const [controlXs, controlSm, controlBase, controlLg] = DEFAULT_CONTROL_RADII;

  applyCssVar("--radius", `${radius}px`);
  applyCssVar("--radius-2", `${radius2}px`);
  applyCssVar("--radius-3", `${radius3}px`);
  applyCssVar("--radius-4", `${radius4}px`);
  applyCssVar("--control-radius-xs", `${controlXs}px`);
  applyCssVar("--control-radius-sm", `${controlSm}px`);
  applyCssVar("--control-radius", `${controlBase}px`);
  applyCssVar("--control-radius-lg", `${controlLg}px`);
};

/** @description 全局状态仓库 */
export const useGlobalStore = defineStore("geeker-global", () => {
  const persisted = loadPersistedAppearance();

  /** 是否折叠菜单 */
  const isCollapse = ref(false);
  /** 是否启用暗黑模式 */
  const isDark = ref(Boolean(persisted?.isDark));
  /** 当前主题色 */
  const themeColor = ref(normalizeHexColor(persisted?.themeColor));
  /** Element 组件尺寸 */
  const assemblySize = ref<"large" | "default" | "small">("default");

  /** @description 持久化当前外观配置 */
  const persist = () => {
    persistAppearance({
      isDark: isDark.value,
      themeColor: themeColor.value,
    });
  };

  /** @description 应用当前外观配置 */
  const applyAppearance = () => {
    applyAccentColor(themeColor.value, isDark.value);
    applyRadiusVars();
    document.documentElement.classList.toggle("dark", isDark.value);
    document.documentElement.style.colorScheme = isDark.value ? "dark" : "light";
    persist();
  };

  /** @description 初始化主题配置 */
  const initTheme = () => {
    applyAppearance();
  };

  /** @description 设置菜单折叠状态 */
  const setCollapse = (value = !isCollapse.value) => {
    isCollapse.value = value;
  };

  /** @description 设置主题模式 */
  const setTheme = (value = !isDark.value) => {
    isDark.value = value;
    applyAppearance();
  };

  /** @description 切换浅色主题 */
  const setLight = (value = !isDark.value) => {
    setTheme(value);
  };

  /** @description 设置主题色 */
  const setThemeColor = (value: string) => {
    themeColor.value = normalizeHexColor(value);
    applyAppearance();
  };

  return {
    isCollapse,
    isDark,
    themeColor,
    assemblySize,
    initTheme,
    setCollapse,
    setTheme,
    setLight,
    setThemeColor,
  };
});
