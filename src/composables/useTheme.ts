import type { Theme } from '@/theme'
import { DEFAULT_THEME, THEME_CONFIG, updateTheme } from '@/theme'
import { getExpiringStorage } from '@/utils/storage'

const theme = ref<Theme>(getExpiringStorage('theme', DEFAULT_THEME))

// 切换主题
export function useTheme() {
  async function setTheme(newTheme: Theme) {
    theme.value = newTheme
    await updateTheme(newTheme)
  }
  // 切换主题
  const toggleTheme = () => {
    if (!theme.value) {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      setTheme(!prefersDark ? 'dark' : 'light')
    }
    else {
      const index = THEME_CONFIG.findIndex(item => item === theme.value)
      setTheme(THEME_CONFIG[(index + 1) % THEME_CONFIG.length] || DEFAULT_THEME)
    }
  }

  // 监听系统主题变化
  const watchSystemTheme = () => {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      // 只有在用户没有明确设置主题时才跟随系统变化
      const savedTheme = getExpiringStorage('theme', '')
      if (!savedTheme) {
        setTheme(e.matches ? 'dark' : 'light')
      }
    })
  }

  return {
    setTheme,
    toggleTheme,
    watchSystemTheme,
    theme: readonly(theme),
  }
}
