import { useGlobalStore } from "@/stores/modules/global";

/** @description 主题切换相关方法 */
export const useTheme = () => {
  const $globalStore = useGlobalStore();

  return {
    initTheme: $globalStore.initTheme,
    switchDark: $globalStore.setTheme,
    changePrimary: $globalStore.setThemeColor,
  };
};
