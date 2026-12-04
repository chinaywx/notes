---
layout: home

hero:
  name: 笔记库
  text: 文档与笔记的静态站点
  tagline: 用 Markdown 写作，用 Git 管理，用 GitHub Pages 发布
  actions:
    - theme: brand
      text: 快速开始
      link: /guide/getting-started
    - theme: alt
      text: 发布流程
      link: /guide/deploy

features:
  - title: 纯 Markdown 写作
    details: 代码块、表格、提示容器、数学公式、图片全部支持，写作只关心内容本身。
  - title: 主题与结构清晰
    details: 侧边栏、顶部导航、本页目录、上一篇/下一篇自动生成，长文档也不迷路。
  - title: 内置全文搜索
    details: 本地搜索索引随构建生成，不需要第三方搜索服务，也不产生额外费用。
  - title: 推送即发布
    details: 配好一次 GitHub Actions，之后每次 push 自动构建并上线。
---

## 这套站点怎么用

三条命令跑起来：

```bash
npm install
npm run docs:dev      # 本地预览 http://localhost:5173
npm run docs:build    # 生成静态文件到 docs/.vitepress/dist
```

内容都在 `docs/` 目录下，一个 `.md` 就是一个页面。新增页面后到 `docs/.vitepress/config.mts` 的 `sidebar` 里挂一条链接即可。

:::: tip 想换成别的风格？
这套配置是 VitePress 默认主题 + 轻量 CSS 覆盖。要换主题色改 `docs/.vitepress/theme/custom.css` 里的 `--vp-c-brand-1/2/3`；要换整套皮肤可接入 `vitepress` 生态里的任意主题包。
::::