import { ElLoading } from "element-plus";

/** 全局请求加载实例 */
let loadingInstance: ReturnType<typeof ElLoading.service>;
/** 当前正在加载的请求数量 */
let needLoadingRequestCount = 0;

/** @description 开启全屏加载 */
const startLoading = (text = "加载中") => {
  loadingInstance = ElLoading.service({
    fullscreen: true,
    lock: true,
    text,
    background: "rgba(0, 0, 0, 0.7)",
  });
};

/** @description 关闭全屏加载 */
const endLoading = () => {
  loadingInstance.close();
};

/** @description 显示全屏加载 */
export const showFullScreenLoading = (text = "加载中") => {
  if (needLoadingRequestCount === 0) {
    startLoading(text);
  }
  needLoadingRequestCount++;
};

/** @description 尝试隐藏全屏加载 */
export const tryHideFullScreenLoading = () => {
  if (needLoadingRequestCount <= 0) return;
  needLoadingRequestCount--;
  if (needLoadingRequestCount === 0) {
    endLoading();
  }
};
