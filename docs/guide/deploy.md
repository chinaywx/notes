# 发布到 GitHub Pages

整条链路：本地写完 → push 到 GitHub → Actions 自动构建 → Pages 自动上线。配好一次，之后只 push。

## 一、推代码到 GitHub

### 1. 建仓库

在 GitHub 新建一个 **Public** 仓库（Pages 免费版要求公开；私有仓库发布 Pages 需要组织付费计划）。仓库名两种选法：

| 仓库名 | 站点地址 | `BASE` 取值 |
| --- | --- | --- |
| `notes`（任意名） | `https://<用户名>.github.io/notes/` | `/<仓库名>/` |
| `<用户名>.github.io` | `https://<用户名>.github.io/` | `/` |

### 2. 本地初始化并推送

在项目根目录执行（把 `<用户名>` 和 `<仓库名>` 换成实际值）：

```bash
git init
git branch -M main
git config user.email "你的邮箱"        # 只对本仓库生效，不动全局配置
git add .
git commit -m "init: docs site"
git remote add origin https://github.com/<用户名>/<仓库名>.git
git push -u origin main
```

::: warning 首次 push 会要凭据
HTTPS 方式需要 Personal Access Token（GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)，勾 `repo` 权限），密码位置填 token。不想折腾 token 就装 GitHub CLI 后 `gh auth login`，或者直接用 SSH key。
:::

## 二、配置自动发布

项目里已经放了 `.github/workflows/deploy.yml`，内容是标准的 VitePress → Pages 流程：

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - name: Build
        env:
          BASE: /${{ github.event.repository.name }}/
        run: npm run docs:build
      - uses: actions/configure-pages@v5
      - uses: actions/upload-pages-artifact@v3
        with:
          path: docs/.vitepress/dist
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

关键点：

- `BASE` 用了仓库名，所以项目站不需要手改 `base`。如果仓库是 `<用户名>.github.io`，把这行改成 `BASE: /`。
- `fetch-depth: 0` 是给 `lastUpdated` 用的，浅克隆拿不到提交历史，页脚的"最后更新"会是空的。
- `npm ci` 依赖 `package-lock.json`，要一起提交上去。

## 三、打开 Pages

1. 打开仓库 **Settings → Pages**。
2. **Source** 选 **GitHub Actions**（不是 "Deploy from a branch"）。
3. 回到 **Actions** 标签，看 `Deploy to GitHub Pages` 这次运行；两个 job 都变绿后，Pages 页面顶部会显示站点地址。

首次部署大约 1–2 分钟，之后每次 push 到 `main` 都会重新构建。

## 四、换成自己的域名（可选）

1. 域名 DNS 加一条 CNAME，指向 `<用户名>.github.io`。
2. 仓库 Settings → Pages → Custom domain 填入域名，勾上 Enforce HTTPS。
3. 在 `docs/public/` 下建一个 `CNAME` 文件，内容就是你的域名（一行）。这样每次部署不会把绑定冲掉。

换域名后 `base` 要改成 `/`，即把工作流里的 `BASE` 改成 `BASE: /`。

## 五、常见报错对照

| 现象 | 原因 | 处理 |
| --- | --- | --- |
| 页面白屏，控制台报 404 一堆 `.js` | `base` 和实际部署路径不一致 | 项目站必须是 `/<仓库名>/`，用户主页才是 `/` |
| Actions 里 `npm ci` 失败 | 没有 `package-lock.json` 或 node 版本不匹配 | 本地先跑一次 `npm install` 生成锁文件并提交 |
| 构建成功但页面 404 | Pages 的 Source 选成了分支部署 | 改成 GitHub Actions |
| 页脚没有"最后更新" | 浅克隆没有 git 历史 | `fetch-depth: 0` |
| 样式丢失 / 图片裂 | 图片放在了 `docs/` 但没进 `public/` | 静态资源统一放 `docs/public/` |
| push 被拒 (403) | token 权限不足或过期 | 重新签发带 `repo` 的 token |

## 六、不想用 GitHub Pages 的话

产物是纯静态目录 `docs/.vitepress/dist`，其他宿主的做法都是同一件事：

- **Vercel / Netlify**：连仓库，Build Command 填 `npm run docs:build`，Output 目录填 `docs/.vitepress/dist`，`base` 保持 `/`。
- **自建 Nginx**：本地 `npm run docs:build`，把 `dist` 整个目录 scp 到服务器站点目录即可，`base` 保持 `/`。
- **国内访问慢**：GitHub Pages 在国内偶发不稳定，可以把同一份产物同时推到 Gitee Pages 或自己的对象存储（OSS/COS）做镜像。