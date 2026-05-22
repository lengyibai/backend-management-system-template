<script setup lang="ts"></script>

<template>
  <div class="main-container">
    <router-view v-slot="{ Component, route }">
      <transition appear name="fade-transform" mode="out-in">
        <keep-alive>
          <component :is="Component" :key="String(route.name || route.path)" />
        </keep-alive>
      </transition>
    </router-view>
  </div>
</template>

<style scoped lang="less">
@import url("./index.less");
</style>
