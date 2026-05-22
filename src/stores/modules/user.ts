import { defineStore } from "pinia";
import { ref } from "vue";

import { UserState } from "@/stores/interface";
import { localGet, localRemove, localSet } from "@/utils";

const USER_TOKEN_STORAGE_KEY = "geeker-user-token";
const USER_INFO_STORAGE_KEY = "geeker-user-info";
const defaultUserInfo = { name: "Geeker" };

const getUserToken = () => {
  const persistedToken = localGet(USER_TOKEN_STORAGE_KEY);
  return typeof persistedToken === "string" ? persistedToken : "";
};

const getUserInfo = () => {
  const persistedUserInfo = localGet(USER_INFO_STORAGE_KEY);
  if (persistedUserInfo && typeof persistedUserInfo === "object" && typeof persistedUserInfo.name === "string") {
    return persistedUserInfo;
  }
  return defaultUserInfo;
};

/** @description 用户状态 */
/** @description 用户状态仓库 */
export const useUserStore = defineStore("geeker-user", () => {
  /** 用户令牌 */
  const token = ref<string>(getUserToken());
  /** 用户信息 */
  const userInfo = ref<UserState["userInfo"]>(getUserInfo());

  /** @description 设置登录令牌 */
  const setToken = (tokenValue: string) => {
    token.value = tokenValue;
    if (tokenValue) {
      localSet(USER_TOKEN_STORAGE_KEY, tokenValue);
      return;
    }
    localRemove(USER_TOKEN_STORAGE_KEY);
  };

  /** @description 设置用户信息 */
  const setUserInfo = (userInfoValue: UserState["userInfo"]) => {
    userInfo.value = userInfoValue;
    localSet(USER_INFO_STORAGE_KEY, userInfoValue);
  };

  return { token, userInfo, setToken, setUserInfo };
});
