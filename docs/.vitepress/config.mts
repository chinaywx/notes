import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: '笔记库',
  description: '基于 Markdown 的文档与笔记站点',
  // 部署到 https://<user>.github.io/<repo>/ 时由工作流注入 /<repo>/
  // 若仓库名是 <user>.github.io（用户主页），把 BASE 改成 '/'
  base: process.env.BASE ?? '/',
  cleanUrls: true,
  lastUpdated: true,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#3451b2' }]
  ],

  markdown: {
    lineNumbers: true,
    image: { lazyLoading: true }
  },

  themeConfig: {
    logo: '/logo.svg',

    nav: [
      { text: '指南', link: '/guide/getting-started', activeMatch: '/guide/' },
      { text: '项目', link: '/projects/', activeMatch: '/projects/' },
      { text: '笔记', link: '/notes/', activeMatch: '/notes/' },
      { text: '发布', link: '/guide/deploy' }
    ],

    sidebar: {
      '/guide/': [
        {
          text: '开始使用',
          items: [
            { text: '快速开始', link: '/guide/getting-started' },
            { text: '目录与写作规范', link: '/guide/writing' },
            { text: '发布到 GitHub Pages', link: '/guide/deploy' }
          ]
        }
      ],
      '/projects/': [
        {
          text: '项目笔记',
          items: [
            { text: '全部项目', link: '/projects/' },
            { text: '文档知识库', link: '/projects/knowledge-base/' }
          ]
        }
      ],
      '/projects/knowledge-base/': [
        {
          text: '文档知识库',
          items: [{ text: '项目总览', link: '/projects/knowledge-base/' }]
        },
        {
          text: '一、数据模型与入口',
          items: [
            { text: '文档模型：要保留什么', link: '/projects/knowledge-base/document' },
            { text: '采集与准入：先把账建对', link: '/projects/knowledge-base/ingestion' }
          ]
        },
        {
          text: '二、入库流水线',
          items: [
            { text: '文档解析与数字身份', link: '/projects/knowledge-base/parsing' },
            { text: '文本清洗与锚点保真', link: '/projects/knowledge-base/cleaning' },
            { text: '文本切分：边界与粒度', link: '/projects/knowledge-base/chunking' },
            { text: '文档卡片：文档级索引', link: '/projects/knowledge-base/doc-card' }
          ]
        },
        {
          text: '三、索引与存储',
          items: [{ text: '向量化：模型、度量与存储', link: '/projects/knowledge-base/embedding' }]
        },
        {
          text: '四、在线服务与闭环',
          items: [
            { text: '检索、重排与证据组装', link: '/projects/knowledge-base/retrieval' },
            { text: 'Agent 接口：工具契约', link: '/projects/knowledge-base/agent-interface' },
            { text: '效果评估：分层与归因', link: '/projects/knowledge-base/evaluation' }
          ]
        }
      ],
      '/notes/': [
        {
          text: '笔记',
          items: [
            { text: '全部笔记', link: '/notes/' },
            { text: '项目笔记', link: '/projects/' },
            { text: '示例：Agent 开发笔记', link: '/notes/agent-notes' },
            { text: '示例：读书笔记', link: '/notes/reading' }
          ]
        }
      ]
    },

    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
          modal: {
            noResultsText: '没有找到结果',
            resetButtonTitle: '清除查询',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭'
            }
          }
        }
      }
    },

    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '外观',
    externalLinkIcon: true,
    lastUpdated: {
      text: '最后更新',
      formatOptions: { dateStyle: 'short', timeStyle: 'short' }
    },

    socialLinks: [{ icon: 'github', link: 'https://github.com/' }],

    footer: {
      message: '基于 VitePress 构建 · 内容以 Markdown 维护',
      copyright: 'Copyright © 2026'
    }
  }
})
