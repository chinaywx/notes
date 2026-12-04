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
      '/notes/': [
        {
          text: '笔记',
          items: [
            { text: '全部笔记', link: '/notes/' },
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