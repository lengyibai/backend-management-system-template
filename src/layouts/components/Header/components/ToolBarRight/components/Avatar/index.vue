<script setup lang="ts">
import { useRouter } from "vue-router";
import { ElMessageBox, ElMessage } from "element-plus";

import { useUserStore } from "@/stores/modules/user";
import { ROUTE_PATH } from "@/routers/routes";

const router = useRouter();
const $userStore = useUserStore();

/** @description 退出登录 */
const logout = () => {
  ElMessageBox.confirm("您是否确认退出登录?", "温馨提示", {
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    type: "warning",
  })
    .then(() => {
      //清除本地登录状态
      $userStore.setToken("");
      $userStore.setUserInfo({ name: "Geeker" });

      //重定向到登录页
      router.replace(ROUTE_PATH.LOGIN);
      ElMessage.success("退出登录成功！");
    })
    .catch(() => {});
};
</script>

<template>
  <el-dropdown trigger="click">
    <div class="avatar">
      <img src="@/assets/images/avatar.gif" alt="avatar" />
    </div>

    <template #dropdown>
      <el-dropdown-menu>
        <el-dropdown-item @click="logout">
          <el-icon><SwitchButton /></el-icon>退出登录
        </el-dropdown-item>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
</template>

<style scoped lang="less">
.avatar {
  overflow: hidden;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  cursor: pointer;

  img {
    width: 100%;
    height: 100%;
  }
}
</style>
