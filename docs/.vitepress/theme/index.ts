import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import DownloadCard from './DownloadCard.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('DownloadCard', DownloadCard)
  }
} satisfies Theme
