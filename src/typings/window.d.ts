declare global {
  interface Navigator {
    /** IE 下载接口 */
    msSaveOrOpenBlob: (blob: Blob, fileName: string) => void;
    /** 浏览器语言字段 */
    browserLanguage: string;
  }
}

export {};
