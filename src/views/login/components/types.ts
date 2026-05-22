import type { ElForm } from "element-plus";

/** @description 登录表单状态 */
export interface LoginFormState {
  /** 用户名 */
  username: string;
  /** 密码 */
  password: string;
}

/** @description 登录表单实例类型 */
export type FormInstance = InstanceType<typeof ElForm>;
