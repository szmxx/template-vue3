import { addSharedTransitions, removeSharedTransitions } from '@/utils/viewTransition'

/**
 * Vue composable 用于管理共享元素过渡样式
 * @param names 共享元素过渡名称数组
 * @param options 动画选项
 */
export function useSharedTransition(
  names: string[],
  options: { duration?: string, timingFunction?: string } = {},
) {
  // 组件挂载时添加共享元素过渡样式
  onMounted(() => {
    addSharedTransitions(names, options)
  })

  // 组件卸载时移除共享元素过渡样式
  onUnmounted(() => {
    removeSharedTransitions(names)
  })

  // 返回相关函数以便手动控制
  return {
    addSharedTransitions,
    removeSharedTransitions,
  }
}
