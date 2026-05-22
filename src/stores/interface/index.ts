/** @description 组件尺寸类型 */
export type AssemblySizeType = "large" | "default" | "small";

/** @description 全局状态 */
export interface GlobalState {
  /** 组件尺寸 */
  assemblySize: AssemblySizeType;
  /** 是否为暗黑主题 */
  isDark: boolean;
  /** 是否折叠菜单 */
  isCollapse: boolean;
  /** 主题色 */
  themeColor: string;
}

/** @description 用户状态 */
export interface UserState {
  /** 登录令牌 */
  token: string;
  /** 用户信息 */
  userInfo: { name: string };
}

/** @description 标签页菜单项 */
export interface TabsMenuProps {
  /** 图标名称 */
  icon: string;
  /** 标题 */
  title: string;
  /** 路由路径 */
  path: string;
  /** 路由名称 */
  name: string;
  /** 是否允许关闭 */
  close: boolean;
}

/** @description 标签页状态 */
export interface TabsState {
  /** 标签页菜单列表 */
  tabsMenuList: TabsMenuProps[];
}

/** @description 认证状态 */
export interface AuthState {
  /** 登录令牌 */
  token: string;
  /** 是否已登录 */
  isLogin: boolean;
}
