import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// GitHub Pages 用户站（liujitcn.github.io）部署在根路径，base 保持 '/'
export default defineConfig({
  base: '/',
  plugins: [vue()],
})
