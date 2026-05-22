/** @description 栅格断点类型 */
export type BreakPoint = "xs" | "sm" | "md" | "lg" | "xl";

/** @description 响应式栅格配置 */
export type Responsive = {
  /** 占用列数 */
  span?: number;
  /** 左侧偏移列数 */
  offset?: number;
};
