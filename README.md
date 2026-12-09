# 笔记库 · 文档笔记站

基于 VitePress 的 Markdown 文档笔记站，配好 GitHub Actions 后，push 即自动发布到 GitHub Pages。

## 本地运行

```bash
npm install
npm run docs:dev        # http://localhost:5173
npm run docs:build      # 产物在 docs/.vitepress/dist
npm run docs:preview    # 预览构建产物
```

## 发布

1. GitHub 新建 Public 仓库。
2. 本地 `git init` → 提交 → `git remote add origin ...` → `git push -u origin main`。
3. 仓库 Settings → Pages → Source 选 **GitHub Actions**。
4. 等 Actions 里 `Deploy to GitHub Pages` 跑完，站点上线。

细节和报错对照见站内 `/guide/deploy` 页面。

## 结构

```text
docs/
├── .vitepress/
│   ├── config.mts      # 标题、导航、侧边栏、本地搜索
│   └── theme/          # 主题入口 + 自定义 CSS
├── public/             # logo、favicon、图片（原样拷贝）
├── guide/              # 指南
├── projects/           # 项目笔记，按项目建立独立目录
├── notes/              # 笔记
└── index.md            # 首页
.github/workflows/deploy.yml   # 自动发布
```

## 改造成自己的站

| 想改什么 | 改哪里 |
| --- | --- |
| 站点名 / 简介 | `docs/.vitepress/config.mts` 的 `title`、`description` |
| 顶部导航 | 同文件 `themeConfig.nav` |
| 侧边栏 | 同文件 `themeConfig.sidebar` |
| 主题色 | `docs/.vitepress/theme/custom.css` 的 `--vp-c-brand-1/2/3` |
| 首页文案 | `docs/index.md` 的 frontmatter |
