# 目录与写作规范

## 新增页面

1. 在 `docs/` 下建目录和 `.md` 文件，例如 `docs/guide/2026-12-04.md`。
2. 在 `docs/.vitepress/config.mts` 的 `sidebar` 对应分组里加一行：

```ts
{ text: '12 月 4 日', link: '/guide/2026-12-04' }
```

3. 保存即生效，本地开发时侧边栏会热更新。

::: tip 链接写法
站内链接写成以 `/` 开头的绝对路径，例如 `/projects/knowledge-base/ingestion`，不要写 `../projects/knowledge-base/ingestion.md`。配置里开了 `cleanUrls: true`，所以链接不带 `.html` 后缀。
:::

## 新增项目笔记

长期项目笔记统一放在 `docs/projects/<project-name>/` 下，每个项目至少有一个 `index.md` 作为项目入口：

```text
docs/projects/
├── index.md
├── knowledge-base/
│   ├── index.md
│   └── ingestion.md
└── another-project/
    └── index.md
```

项目目录名使用英文小写加连字符，页面路由对应为 `/projects/<project-name>/`。在 `config.mts` 的顶层 `sidebar` 对象中，以 `/projects/<project-name>/` 为键配置该项目的侧边栏，避免不同项目的导航互相混入。

## 常用语法

### 提示容器

```md
::: tip 提示
内容
:::

::: warning 注意
内容
:::

::: danger 警告
内容
:::

::: details 折叠块
点开才看到的内容
:::
```

效果：

::: tip 提示
这是一条提示。
:::

::: warning 注意
这是一条注意。
:::

### 代码块

在 ``` 后面加语言名即可高亮，配置里开了行号：

```ts
export function debounce<T extends (...args: any[]) => void>(fn: T, wait = 200) {
  let timer: ReturnType<typeof setTimeout> | null = null
  return (...args: Parameters<T>) => {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => fn(...args), wait)
  }
}
```

### 表格与任务清单

| 字段 | 说明 |
| --- | --- |
| `title` | 站点标题，显示在浏览器标签和导航左上角 |
| `base` | 部署子路径，项目站为 `/<repo>/` |

- [x] 初始化项目
- [x] 写第一篇笔记
- [ ] 配好 GitHub Actions
- [ ] 绑定自定义域名

### 图片

把图片放进 `docs/public/`，引用时从根开始：

```md
![示意图](/img/diagram.png)
```

`public/` 里的文件在构建时原样拷到站点根目录，不加任何处理。

### 数学公式

需要装 `markdown-it-mathjax3`：

```bash
npm i -D markdown-it-mathjax3
```

然后在 `config.mts` 的 `markdown` 里加：

```ts
markdown: {
  config: (md) => {
    md.use(mathjax3)
  }
}
```

## 写作上的三个建议

1. 一个页面只讲一件事，标题层级从 `##` 开始（`#` 交给页面 `title`）。
2. 每篇开头用 frontmatter 设 `title` 和 `description`，搜索结果里显示的就是这两项。
3. 目录名用英文小写加连字符，文件名尽量带日期，排序和检索都方便。
