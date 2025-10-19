/**
 * View Transition API 共享元素过渡样式管理工具
 * 用于动态创建和管理共享元素过渡的CSS样式
 */

interface SharedTransitionOptions {
  duration?: string
  timingFunction?: string
}

class SharedTransitionManager {
  private styleElement: HTMLStyleElement | null = null
  private transitionNames: Set<string> = new Set()

  /**
   * 为指定的过渡名称添加共享元素过渡样式
   * @param names 过渡名称数组
   * @param options 动画选项
   */
  addSharedTransitions(names: string[], options: SharedTransitionOptions = {}): void {
    const {
      duration = '0.6s',
      timingFunction = 'ease-in-out',
    } = options

    // 添加新的过渡名称到集合中
    names.forEach(name => this.transitionNames.add(name))

    // 更新样式
    this.updateStyles(duration, timingFunction)
  }

  /**
   * 为单个过渡名称添加共享元素过渡样式
   * @param name 过渡名称
   * @param options 动画选项
   */
  addSharedTransition(name: string, options: SharedTransitionOptions = {}): void {
    this.addSharedTransitions([name], options)
  }

  /**
   * 移除指定的过渡名称样式
   * @param names 过渡名称数组
   */
  removeSharedTransitions(names: string[]): void {
    names.forEach(name => this.transitionNames.delete(name))
    this.updateStyles()
  }

  /**
   * 移除单个过渡名称样式
   * @param name 过渡名称
   */
  removeSharedTransition(name: string): void {
    this.removeSharedTransitions([name])
  }

  /**
   * 清除所有共享元素过渡样式
   */
  clearAllSharedTransitions(): void {
    this.transitionNames.clear()
    this.updateStyles()
  }

  /**
   * 更新样式元素
   * @param duration 动画持续时间
   * @param timingFunction 动画缓动函数
   */
  private updateStyles(duration = '0.6s', timingFunction = 'ease-in-out'): void {
    // 如果已存在样式元素，先移除
    if (this.styleElement) {
      this.styleElement.remove()
    }

    // 如果没有过渡名称，直接返回
    if (this.transitionNames.size === 0) {
      return
    }

    // 创建新的样式元素
    this.styleElement = document.createElement('style')
    this.styleElement.setAttribute('data-view-transition-styles', 'shared-elements')

    // 生成CSS规则
    let cssRules = ''

    this.transitionNames.forEach((transitionName) => {
      cssRules += `
::view-transition-old(${transitionName}),
::view-transition-new(${transitionName}) {
  animation-duration: ${duration};
  animation-timing-function: ${timingFunction};
}
`
    })

    this.styleElement.textContent = cssRules
    document.head.appendChild(this.styleElement)
  }
}

// 创建单例实例
export const sharedTransitionManager = new SharedTransitionManager()

// 便捷函数
export function addSharedTransitions(names: string[], options?: SharedTransitionOptions): void {
  sharedTransitionManager.addSharedTransitions(names, options)
}

export function addSharedTransition(name: string, options?: SharedTransitionOptions): void {
  sharedTransitionManager.addSharedTransition(name, options)
}

export function removeSharedTransitions(names: string[]): void {
  sharedTransitionManager.removeSharedTransitions(names)
}

export function removeSharedTransition(name: string): void {
  sharedTransitionManager.removeSharedTransition(name)
}

export function clearAllSharedTransitions(): void {
  sharedTransitionManager.clearAllSharedTransitions()
}
