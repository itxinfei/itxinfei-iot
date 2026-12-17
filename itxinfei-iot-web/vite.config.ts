import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import svgLoader from 'vite-svg-loader'

// Vue 2 (vue-cli/webpack) → Vue 3 (Vite) 迁移： vue.config.js 的等价配置
// - publicPath './' → base './'（子路径部署）
// - style-resources-loader 注入 _variables/_mixins → css.preprocessorOptions.scss.additionalData
// - devServer.proxy /api → http://127.0.0.1:9093（pathRewrite 去掉 /api 前缀）
export default defineConfig({
  base: './',
  plugins: [vue(), svgLoader()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  css: {
    preprocessorOptions: {
      scss: {
        // 旧 vue.config.js 的 style-resources-loader patterns：每个 scss 文件自动前置引入
        additionalData: `@use "@/styles/_variables.scss" as *;\n@use "@/styles/_mixins.scss" as *;`
      }
    }
  },
  server: {
    port: 9092,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:9093',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  }
})
