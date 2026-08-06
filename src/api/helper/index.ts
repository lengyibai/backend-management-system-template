import axios, {
  AxiosError,
  type AxiosInstance,
  type AxiosRequestConfig,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from "axios";
import { ElMessage } from "element-plus";

import type { ResultData } from "../interface";
import { API_TIP } from "../config";

import { AuthStore } from "@/stores/modules/auth";
import { showFullScreenLoading, tryHideFullScreenLoading } from "@/components/Loading/fullScreen";

/** 请求配置 */
const config = {
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 30000,
};

/** 请求防重复映射 */
const pendingRequest = new Map<string, boolean>();
/** 重复请求错误码 */
const REPEAT_REQUEST_CODE = "ERR_REPEAT_REQUEST";

/** @description 获取请求提示文案 */
const getRequestTip = (url = "") => {
  return API_TIP.REQUEST[url];
};

/** @description 判断是否为普通对象 */
const isPlainObject = (value: unknown) => {
  return Object.prototype.toString.call(value) === "[object Object]";
};

/** @description 稳定化请求参数顺序 */
const normalizeRequestValue = (value: unknown): unknown => {
  if (typeof URLSearchParams !== "undefined" && value instanceof URLSearchParams) {
    return value.toString();
  }

  if (typeof FormData !== "undefined" && value instanceof FormData) {
    return Array.from(value.entries()).sort(([prevKey], [nextKey]) => prevKey.localeCompare(nextKey));
  }

  if (Array.isArray(value)) {
    return value.map((item) => normalizeRequestValue(item));
  }

  if (isPlainObject(value)) {
    return Object.keys(value as Record<string, unknown>)
      .sort()
      .reduce<Record<string, unknown>>((result, key) => {
        result[key] = normalizeRequestValue((value as Record<string, unknown>)[key]);
        return result;
      }, {});
  }

  return value;
};

/** @description 稳定化序列化请求参数 */
const stableStringify = (value: unknown) => {
  if (value === undefined || value === null || value === "") return "";

  try {
    /** 请求参数对象 */
    const data = typeof value === "string" ? JSON.parse(value) : value;

    return JSON.stringify(normalizeRequestValue(data));
  } catch {
    return String(value);
  }
};

/** @description 生成请求唯一标识 */
const genRequestKey = (requestConfig: AxiosRequestConfig) => {
  const { method, url, params, data } = requestConfig;

  return [method?.toLowerCase(), url, stableStringify(params), stableStringify(data)].join("|");
};

/** @description 判断是否需要拦截重复请求 */
const shouldBlockRepeatRequest = (requestConfig?: AxiosRequestConfig) => {
  return !!requestConfig?.method && requestConfig.method.toLowerCase() !== "get";
};

/** @description 判断是否为文件响应 */
const isFileResponse = (response: AxiosResponse) => {
  return (
    response.headers["content-disposition"] !== undefined ||
    response.config.responseType === "blob" ||
    response.config.responseType === "arraybuffer"
  );
};

/** @description 移除请求防重复记录 */
const removePendingRequest = (requestConfig?: AxiosRequestConfig) => {
  if (!requestConfig || !shouldBlockRepeatRequest(requestConfig)) return;

  pendingRequest.delete(genRequestKey(requestConfig));
};

/** @description 请求工具类 */
class RequestHttp {
  /** Axios实例 */
  service: AxiosInstance;

  /** @description 构造请求实例
   * @param axiosConfig Axios配置
   */
  public constructor(axiosConfig: AxiosRequestConfig) {
    this.service = axios.create(axiosConfig);

    /** @description 注册请求拦截器 */
    this.service.interceptors.request.use(
      (requestConfig: InternalAxiosRequestConfig) => {
        if (shouldBlockRepeatRequest(requestConfig)) {
          /** 请求唯一标识 */
          const key = genRequestKey(requestConfig);

          if (pendingRequest.get(key)) {
            return Promise.reject(new AxiosError("重复请求被拦截", REPEAT_REQUEST_CODE, requestConfig));
          }

          pendingRequest.set(key, true);
        }

        /** 请求头对象 */
        const headers = requestConfig.headers;
        /** 登录令牌 */
        const token = AuthStore().token;

        headers["x-site"] = "s558";

        if (token) {
          headers["Authorization"] = `Bearer ${token}`;
        }

        /** 操作提示文案 */
        const text = getRequestTip(requestConfig.url);

        if (text) {
          showFullScreenLoading(text);
        }

        return requestConfig;
      },
      (error: AxiosError) => {
        if (error.code === REPEAT_REQUEST_CODE) {
          return Promise.reject(error);
        }

        removePendingRequest(error.config);

        /** 操作提示文案 */
        const text = getRequestTip(error.config?.url);

        if (text) {
          tryHideFullScreenLoading();
        }

        return Promise.reject(error);
      },
    );

    /** @description 注册响应拦截器 */
    this.service.interceptors.response.use(
      (response) => {
        removePendingRequest(response.config);

        /** 操作提示文案 */
        const text = getRequestTip(response.config.url);

        if (text) {
          tryHideFullScreenLoading();
        }

        if (isFileResponse(response)) {
          return response;
        }

        const { data } = response;

        if (data.code !== 0) {
          ElMessage.error(data.message || "请求失败");
          return Promise.reject(data);
        }

        if (text) {
          ElMessage.success(`${text}成功`);
        }

        return data;
      },
      (error: AxiosError) => {
        if (error.code === REPEAT_REQUEST_CODE) {
          return Promise.reject(error);
        }

        removePendingRequest(error.config);

        /** 操作提示文案 */
        const text = getRequestTip(error.config?.url);

        if (text) {
          tryHideFullScreenLoading();
        }

        return Promise.reject(error);
      },
    );
  }

  /** @description 发送GET请求
   * @param url 请求地址
   * @param params 查询参数
   * @param requestConfig 额外配置
   */
  get<T = any>(url: string, params = {}, requestConfig = {}): Promise<ResultData<T>> {
    return this.service.get<ResultData<T>, ResultData<T>>(url, { params, ...requestConfig });
  }

  /** @description 发送POST请求
   * @param url 请求地址
   * @param params 请求参数
   * @param requestConfig 额外配置
   */
  post<T = any>(url: string, params = {}, requestConfig = {}): Promise<ResultData<T>> {
    return this.service.post<ResultData<T>, ResultData<T>>(url, params, requestConfig);
  }

  /** @description 发送PATCH请求
   * @param url 请求地址
   * @param params 请求参数
   * @param requestConfig 额外配置
   */
  patch<T = any>(url: string, params = {}, requestConfig = {}): Promise<ResultData<T>> {
    return this.service.patch<ResultData<T>, ResultData<T>>(url, params, requestConfig);
  }

  /** @description 发送PUT请求
   * @param url 请求地址
   * @param params 请求参数
   * @param requestConfig 额外配置
   */
  put<T = any>(url: string, params = {}, requestConfig = {}): Promise<ResultData<T>> {
    return this.service.put<ResultData<T>, ResultData<T>>(url, params, requestConfig);
  }

  /** @description 发送DELETE请求
   * @param url 请求地址
   * @param params 查询参数
   * @param requestConfig 额外配置
   */
  delete<T = any>(url: string, params?: any, requestConfig = {}): Promise<ResultData<T>> {
    return this.service.delete<ResultData<T>, ResultData<T>>(url, { params, ...requestConfig });
  }
}

/** 请求实例 */
const request = new RequestHttp(config);

export { request };
