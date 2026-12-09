---
title: 项目笔记
description: 按项目隔离的长期笔记入口
---

# 项目笔记

项目笔记按项目建立独立目录和路由，共用一套 VitePress 站点、主题、构建流程和全文搜索。

## 当前项目

- [文档知识库](./knowledge-base/)：文档采集准入、解析清洗、切分索引、检索与评测。

## 目录约定

```text
docs/projects/
├── index.md
├── knowledge-base/
│   ├── index.md
│   └── ...
└── another-project/
    ├── index.md
    └── ...
```

每个项目使用独立的 `index.md` 作为入口，项目目录名采用英文小写加连字符。新增项目后，需要把项目入口和主要页面加入 `docs/.vitepress/config.mts` 中对应的侧边栏分组。

::: tip 隔离范围
这套结构隔离文件目录、页面路由和侧边栏导航。所有项目仍会进入同一个构建产物和本地搜索索引，因此适合公开项目笔记，不用于访问权限隔离。
:::
