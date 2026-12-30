# liujitcn.github.io

liujit 的开源主页，基于 **Vue 3 + Vite** 的纯静态单页站点，部署在 **GitHub Pages**（用户站 `https://liujitcn.github.io`）。

## 本地开发

```bash
npm install
npm run dev        # 本地开发预览
npm run build      # 构建产物到 dist/
npm run preview    # 预览构建产物
```

## GitHub Pages 部署

仓库名 `liujitcn.github.io` 是 GitHub Pages 用户站的专用命名。推送 `vX.Y.Z` 格式的正式 Git 标签后，`.github/workflows/deploy.yml` 会自动执行 `npm ci && npm run build` 并部署到 Pages。

仓库 **Settings → Pages → Build and deployment** 的 Source 使用 **GitHub Actions**。`github-pages` 环境的部署规则允许 **Tag** 类型的 `v*`。

## Kubernetes 部署

Kubernetes 中的 `liujit-landing` 从镜像读取网页文件。推送 `vX.Y.Z` 格式的 Git 标签后，`.github/workflows/kubernetes-image.yml` 会把 Vite 构建产物打包到 Nginx 镜像，并发布到 `swr.cn-north-4.myhuaweicloud.com/liujitcn/liujit-landing:X.Y.Z`。发布任务使用仓库中配置的 `SWR_USERNAME` 和 `SWR_PASSWORD`。

日常修改推送到 `main`。需要发布时，对已推送的提交创建并推送一个新的补丁标签。Pages 部署和 Kubernetes 镜像构建会分别启动。

```bash
git tag -a v0.0.4 -m "发布 liujit-landing 0.0.4"
git push origin refs/tags/v0.0.4
```

首次部署新镜像时，保留 Nginx 配置，移除覆盖镜像网页目录的旧 HTML ConfigMap 挂载，然后在 kratos-kube 的「部署实例 → 自动升级」中选择 `liujit-landing` 的 `nginx` 容器。后续补丁镜像通过镜像仓库检查后由平台执行滚动更新。

> 内容集中在 `src/data/site.js`（项目 / 基础库 / 在线演示），文案在 `src/composables/useSite.js` 的 `I18N`（中 / 英）；新增内容改这两处即可。默认亮色主题，可切换到暗色，偏好存于 localStorage。
