<script setup lang="ts">
import { useTheme } from '@/composables/useTheme'

const { t } = useI18n()
const { toggleTheme, theme, watchSystemTheme } = useTheme()

watchSystemTheme()

// 使用View Transition API实现主题切换动画（如果支持）
function handleToggleTheme(event: MouseEvent) {
  // 检查浏览器是否支持View Transition API
  if (!(document as any).startViewTransition) {
    toggleTheme()
    return
  }

  // 获取点击位置
  const x = event.clientX
  const y = event.clientY

  // 计算最大半径（从点击点到最远角的距离）
  const endRadius = Math.hypot(
    Math.max(x, innerWidth - x),
    Math.max(y, innerHeight - y),
  )

  // 开始视图过渡动画
  const transition = (document as any).startViewTransition(() => {
    toggleTheme()
  })

  // 动画准备就绪后执行
  transition.ready.then(() => {
    // 创建剪贴路径动画
    const clipPath = [
      `circle(0px at ${x}px ${y}px)`,
      `circle(${endRadius}px at ${x}px ${y}px)`,

    ]

    // 判断即将切换到的主题是否是暗色主题
    // 如果即将切换到暗色主题，则动画是收缩效果（从大到小）
    // 如果即将切换到其他主题，则动画是扩散效果（从小到大）
    const isDark = theme.value === 'dark'

    document.documentElement.animate(
      {
        clipPath: isDark ? [...clipPath].reverse() : clipPath,
      },
      {
        duration: 500,
        easing: 'ease-in',
        // 当切换到暗色主题时，使用旧视图的过渡效果
        // 当切换到其他主题时，使用新视图的过渡效果
        pseudoElement: isDark ? '::view-transition-old(root)' : '::view-transition-new(root)',
        fill: 'both',
      },
    )
  })
}
</script>

<template>
  <button
    class="rounded-1/2 shadow-lg shadow-color p-2 text-lg"
    :aria-label="t('common.toggleTheme')"
    @click="handleToggleTheme"
  >
    <div v-if="theme === 'light'" class="i-tabler-moon" />
    <div v-else class="i-tabler-sun" />
  </button>
</template>
