<script setup lang="ts" name="login">
import LoginForm from "./components/LoginForm.vue";

import SwitchDark from "@/components/SwitchDark/index.vue";
</script>

<template>
  <div class="login-container global_flex-center">
    <div class="login-box">
      <SwitchDark class="dark" />
      <div class="login-left">
        <img class="login-left-img" src="@/assets/images/login_left.png" alt="login" />
      </div>
      <div class="login-form">
        <div class="login-logo">
          <img class="login-icon" src="@/assets/images/logo.svg" alt="" />
          <div class="logo-text">Geeker-Admin</div>
        </div>
        <LoginForm />
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
@import url("./index.less");
</style>
