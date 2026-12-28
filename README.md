# liujitcn.github.io

liujit 的开源主页，基于 **Vue 3 + Vite** 的纯静态单页站点，部署在 **GitHub Pages**（用户站 `https://liujitcn.github.io`）。

## 本地开发

```bash
npm install
npm run dev        # 本地开发预览
npm run build      # 构建产物到 dist/
npm run preview    # 预览构建产物
```

## 部署

仓库名 `liujitcn.github.io` 是 GitHub Pages 用户站的专用命名。推送到 `main` 分支后，`.github/workflows/deploy.yml` 会自动执行 `npm ci && npm run build` 并部署到 Pages。

首次使用需在仓库 **Settings → Pages → Build and deployment** 中把 Source 设为 **GitHub Actions**。

> 内容集中在 `src/data/site.js`（项目 / 基础库 / 在线演示），文案在 `src/composables/useSite.js` 的 `I18N`（中 / 英）；新增内容改这两处即可。默认亮色主题，可切换到暗色，偏好存于 localStorage。
