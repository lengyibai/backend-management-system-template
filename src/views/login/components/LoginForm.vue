<script setup lang="ts">
import { ref, reactive, onMounted, onBeforeUnmount } from "vue";
import { useRouter } from "vue-router";
import { ElMessage, ElNotification } from "element-plus";
import { CircleClose, UserFilled } from "@element-plus/icons-vue";
import type { ElForm } from "element-plus";

import type { FormInstance, LoginFormState } from "./types";

import { useUserStore } from "@/stores/modules/user";
import { useTabsStore } from "@/stores/modules/tabs";
import { ROUTE_PATH } from "@/routers/routes";

const router = useRouter();
const $userStore = useUserStore();
const $tabsStore = useTabsStore();
/**登录表单实例 */
const loginFormRef = ref<FormInstance>();
const loginRules = reactive({
  username: [{ required: true, message: "请输入用户名", trigger: "blur" }],
  password: [{ required: true, message: "请输入密码", trigger: "blur" }],
});
const demoAccountList = [
  { username: "admin", password: "123456" },
  { username: "user", password: "123456" },
];

/**登录按钮加载状态 */
const loading = ref(false);
const loginForm = reactive<LoginFormState>({
  username: "admin",
  password: "123456",
});

/** @description 模拟登录 */
const login = (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  formEl.validate(async (valid) => {
    if (!valid) return;
    loading.value = true;
    try {
      //校验演示账号
      const matchedAccount = demoAccountList.find((item) => {
        return item.username === loginForm.username && item.password === loginForm.password;
      });
      if (!matchedAccount) {
        ElMessage.error("仅支持演示账号 admin/123456 或 user/123456 登录");
        return;
      }
      $userStore.setToken(`mock-token-${matchedAccount.username}`);
      $userStore.setUserInfo({ name: matchedAccount.username });

      //清空标签页数据
      $tabsStore.setTabs([]);

      //跳转到首页
      router.push(ROUTE_PATH.HOME);
      ElNotification({
        title: "登录成功",
        message: `欢迎回来，${matchedAccount.username}`,
        type: "success",
        duration: 3000,
      });
    } finally {
      loading.value = false;
    }
  });
};

/** @description 重置表单 */
const resetForm = (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  formEl.resetFields();
};

onMounted(() => {
  //监听回车事件触发登录
  document.onkeydown = (e: KeyboardEvent) => {
    if (e.code === "Enter" || e.code === "enter" || e.code === "NumpadEnter") {
      if (loading.value) return;
      login(loginFormRef.value);
    }
  };
});

onBeforeUnmount(() => {
  document.onkeydown = null;
});
</script>

<template>
  <el-form ref="loginFormRef" :model="loginForm" :rules="loginRules" size="large">
    <el-form-item prop="username">
      <el-input v-model="loginForm.username" placeholder="用户名：admin / user">
        <template #prefix>
          <el-icon class="el-input__icon">
            <user />
          </el-icon>
        </template>
      </el-input>
    </el-form-item>
    <el-form-item prop="password">
      <el-input
        v-model="loginForm.password"
        type="password"
        placeholder="密码：123456"
        show-password
        autocomplete="new-password"
      >
        <template #prefix>
          <el-icon class="el-input__icon">
            <lock />
          </el-icon>
        </template>
      </el-input>
    </el-form-item>
  </el-form>
  <div class="login-btn">
    <el-button :icon="CircleClose" round size="large" @click="resetForm(loginFormRef)"> 重置 </el-button>
    <el-button :icon="UserFilled" round size="large" type="primary" :loading="loading" @click="login(loginFormRef)">
      登录
    </el-button>
  </div>
</template>

<style scoped lang="less">
@import url("../index.less");
</style>
