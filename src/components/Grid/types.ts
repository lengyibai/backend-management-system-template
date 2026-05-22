import type { BreakPoint, Responsive } from "./interface/index";

/** @description 栅格组件属性 */
export interface GridProps {
  /** 列数配置 */
  cols?: number | Record<BreakPoint, number>;
  /** 是否折叠 */
  collapsed?: boolean;
  /** 折叠展示行数 */
  collapsedRows?: number;
  /** 栅格间距 */
  gap?: [number, number] | number;
}

/** @description 栅格项组件属性 */
export interface GridItemProps {
  /** 左侧偏移列数 */
  offset?: number;
  /** 占用列数 */
  span?: number;
  /** 是否为后缀项 */
  suffix?: boolean;
  /** 超小屏配置 */
  xs?: Responsive;
  /** 小屏配置 */
  sm?: Responsive;
  /** 中屏配置 */
  md?: Responsive;
  /** 大屏配置 */
  lg?: Responsive;
  /** 超大屏配置 */
  xl?: Responsive;
}
