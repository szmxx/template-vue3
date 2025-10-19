import { getExpiringStorage, setExpiringStorage } from '@/utils/storage'
import themeModules from './custom/index'

export type Theme = keyof typeof themeModules
export type ThemeConfig = Record<Theme, string>

export const DEFAULT_THEME: Theme = ''

export const THEME_CONFIG = Object.keys(themeModules)
export async function loadThemeAsync(theme: Theme) {
  // 对于其他主题，动态加载样式
  if (themeModules[theme]) {
    try {
      await themeModules[theme]()
    }
    catch (error) {
      console.warn(`Failed to load theme: ${theme}`, error)
    }
  }
}

export async function updateTheme(newTheme: Theme) {
  await loadThemeAsync(newTheme)
  document.documentElement.classList.remove('light', 'dark', 'blue', 'green', 'purple')
  setExpiringStorage('theme', newTheme)
  if (!newTheme) {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    newTheme = prefersDark ? 'dark' : 'light'
  }
  document.documentElement.classList.add(newTheme)
}

export async function initTheme() {
  const theme = getExpiringStorage('theme', DEFAULT_THEME)
  await updateTheme(theme)
}
