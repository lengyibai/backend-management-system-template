declare namespace Menu {
  /** @description 菜单项配置 */
  interface MenuOptions {
    /** 路由路径 */
    path: string;
    /** 路由名称 */
    name: string;
    /** 路由组件 */
    component?: string | (() => Promise<unknown>);
    /** 重定向地址 */
    redirect?: string;
    /** 路由元信息 */
    meta: MetaProps;
    /** 子级菜单 */
    children?: MenuOptions[];
  }

  /** @description 路由元信息 */
  interface MetaProps {
    /** 图标名称 */
    icon: string;
    /** 标题 */
    title: string;
    /** 激活菜单路径 */
    activeMenu?: string;
    /** 外链地址 */
    isLink?: string;
    /** 是否隐藏 */
    isHide: boolean;
    /** 是否为全屏页面 */
    isFull: boolean;
    /** 是否固定标签页 */
    isAffix: boolean;
  }
}

declare namespace File {
  /** @description 图片 Mime 类型 */
  type ImageMimeType =
    | "image/apng"
    | "image/bmp"
    | "image/gif"
    | "image/jpeg"
    | "image/pjpeg"
    | "image/png"
    | "image/svg+xml"
    | "image/tiff"
    | "image/webp"
    | "image/x-icon";

  /** @description Excel Mime 类型 */
  type ExcelMimeType = "application/vnd.ms-excel" | "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
}

/** @description 通用键值记录类型 */
declare type Recordable<T = any> = Record<string, T>;

/** @description Vite 环境变量类型 */
declare interface ViteEnv {
  VITE_USER_NODE_ENV: "development" | "production" | "test";
  VITE_GLOB_APP_TITLE: string;
  VITE_PORT: number;
  VITE_OPEN: boolean;
  VITE_REPORT: boolean;
  VITE_ROUTER_MODE: "hash" | "history";
  VITE_DROP_CONSOLE: boolean;
  VITE_PUBLIC_PATH: string;
  VITE_API_URL: string;
  VITE_PROXY: [string, string][];
}

interface ImportMetaEnv extends ViteEnv {
  __: unknown;
}
