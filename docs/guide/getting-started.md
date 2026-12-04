# 快速开始

## 环境要求

| 项目 | 版本要求 | 本机现状 |
| --- | --- | --- |
| Node.js | 18 或更高 | v22.23.2 |
| npm | 任意随 Node 附带版本 | 10.9.8 |
| Git | 2.x | 2.56.1 |

## 安装依赖

在项目根目录（`package.json` 所在位置）执行：

```bash
npm install
```

## 本地预览

```bash
npm run docs:dev
```

浏览器打开终端里输出的地址（默认 `http://localhost:5173`），改 `.md` 文件保存即热更新，不用重启。

## 构建产物

```bash
npm run docs:build
npm run docs:preview
```

产物在 `docs/.vitepress/dist/`，是一堆纯静态文件，任何静态托管（GitHub Pages、Vercel、Netlify、Nginx）都能直接放上去。

## 目录结构

```text
.
├── docs
│   ├── .vitepress
│   │   ├── config.mts        # 站点配置：标题、导航、侧边栏、搜索
│   │   └── theme
│   │       ├── index.ts      # 主题入口
│   │       └── custom.css    # 颜色、字体的覆盖
│   ├── public                # 原样拷贝的静态资源（logo、favicon、图片）
│   ├── guide                 # 指南栏目
│   ├── notes                 # 笔记栏目
│   └── index.md              # 首页
├── .github/workflows/deploy.yml  # GitHub Pages 自动发布
└── package.json
```

## 下一个要改的地方

1. `docs/.vitepress/config.mts` 里的 `title`、`description`、`nav`、`sidebar`、`socialLinks`。
2. `docs/index.md` 的 `hero` 文案，改成你自己的定位。
3. 删掉 `docs/notes/agent-notes.md`、`docs/notes/reading.md` 这两篇示例笔记，写你自己的。