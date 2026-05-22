import { resolve } from "path";
import { pathToFileURL } from "url";

import type { PluginOption } from "vite";
import { defineConfig, loadEnv, ConfigEnv, UserConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import AutoImport from "unplugin-auto-import/vite";
import Components from "unplugin-vue-components/vite";
import { ElementPlusResolver } from "unplugin-vue-components/resolvers";

const createVersionUpdatePlugin = (): PluginOption => ({
  name: "version-update-plugin",
  apply: "build",
  async buildStart() {
    const scriptUrl = pathToFileURL(resolve(process.cwd(), "./auto-script/update-version.js")).href;
    await import(scriptUrl);
  },
});

export default defineConfig(({ mode }: ConfigEnv): UserConfig => {
  const env = loadEnv(mode, process.cwd(), "");
  const proxyApiTarget = env.PROXY_API_TARGET;

  return {
    base: "./",
    plugins: [
      createVersionUpdatePlugin(),
      vue(), // 自动引入 API（可选）
      AutoImport({
        resolvers: [ElementPlusResolver()],
        dts: "src/typings/auto-imports.d.ts",
      }),

      // 自动注册组件 + 自动导入样式
      Components({
        resolvers: [ElementPlusResolver({ importStyle: "css" })],
        dts: "src/typings/components.d.ts",
      }),
    ],
    resolve: {
      alias: {
        "@": resolve(__dirname, "./src"),
      },
    },
    css: {
      preprocessorOptions: {
        less: {
          additionalData: '@import "./src/styles/index.less";',
        },
      },
    },
    server: {
      host: "0.0.0.0",
      port: 9527,
      proxy: {
        "/proxy-api": {
          target: proxyApiTarget,
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/proxy-api/, ""),
        },
      },
      // },
    },
    build: {
      outDir: "dist",
      reportCompressedSize: false,
      chunkSizeWarningLimit: 2000,
      rollupOptions: {
        output: {
          chunkFileNames: "assets/js/[name]-[hash].js",
          entryFileNames: "assets/js/[name]-[hash].js",
          assetFileNames: "assets/[ext]/[name]-[hash].[ext]",
        },
      },
    },
  };
});
