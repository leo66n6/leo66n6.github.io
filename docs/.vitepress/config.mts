import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: '我的视频文档站',
  description: '每期视频配套图文教程与软件工具下载',
  // 如果仓库名是 <用户名>.github.io 保持 '/'；如果是其他仓库名，改成 '/仓库名/'
  base: '/',
  ignoreDeadLinks: true,
  lastUpdated: true,

  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '视频文档', link: '/1001' }
    ],

    sidebar: [
      {
        text: '视频配套文档',
        items: [
          { text: '第 01 期：示例工具安装与使用教程', link: '/1001' },
          { text: '第 02 期：小米电视刷机教程 + 双音频输出', link: '/1002' }
          // 以后每发一期视频，在这里加一行，例如：
          // { text: '第 02 期：xxx 教程', link: '/1002' }
        ]
      }
    ],

    outline: {
      level: [2, 3],
      label: '本页目录'
    },

    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    },

    lastUpdated: {
      text: '最后更新于'
    },

    darkModeSwitchLabel: '主题切换',
    returnToTopLabel: '返回顶部',
    sidebarMenuLabel: '目录',

    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索文档或软件', buttonAriaLabel: '搜索文档' },
          modal: {
            noResultsText: '没有找到相关内容',
            resetButtonTitle: '清除查询',
            footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' }
          }
        }
      }
    }
  }
})
