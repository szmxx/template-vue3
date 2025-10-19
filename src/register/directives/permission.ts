import type { Directive, DirectiveBinding } from 'vue'

interface PermissionValue {
  /**
   * 需要的权限列表
   */
  permissions: string[]
  /**
   * 权限检查模式: 'and' 表示需要拥有所有权限, 'or' 表示拥有任一权限即可
   * @default 'or'
   */
  mode?: 'and' | 'or'
}

// 模拟用户权限获取函数 - 实际项目中应该从store或全局状态管理中获取
function getUserPermissions(): string[] {
  // 这里应该从实际的用户信息中获取权限列表
  // 例如从 store、localStorage 或其他状态管理工具中获取
  // 暂时返回模拟数据
  return ['admin', 'user'] // 实际应该从TokenManager或其他地方获取
}

// 权限检查函数
function checkPermission(el: HTMLElement, binding: DirectiveBinding<PermissionValue | string | string[]>) {
  const { value } = binding

  // 解析权限配置
  let config: PermissionValue
  if (typeof value === 'string') {
    // 单个权限字符串
    config = { permissions: [value] }
  }
  else if (Array.isArray(value)) {
    // 权限数组
    config = { permissions: value }
  }
  else {
    // 对象配置
    config = value
  }

  const { permissions, mode = 'or' } = config

  // 获取用户权限
  const userPermissions = getUserPermissions()

  // 检查权限
  const hasPermission = mode === 'and'
    ? permissions.every(permission => userPermissions.includes(permission))
    : permissions.some(permission => userPermissions.includes(permission))

  // 根据权限结果处理元素显示
  if (!hasPermission) {
    // 没有权限，替换为占位元素或隐藏
    const comment = document.createComment(' permission denied ')
    el.parentNode?.replaceChild(comment, el)
  }
}

/**
 * 权限指令
 *
 * 用法:
 * 1. v-permission="'permission'" - 检查单个权限
 * 2. v-permission="['permission1', 'permission2']" - 检查多个权限 (默认or模式)
 * 3. v-permission="{ permissions: ['permission1', 'permission2'], mode: 'and' }" - 检查多个权限 (and模式)
 */
const permission: Directive = {
  mounted(el: HTMLElement, binding: DirectiveBinding<PermissionValue | string | string[]>) {
    checkPermission(el, binding)
  },

  updated(el: HTMLElement, binding: DirectiveBinding<PermissionValue | string | string[]>) {
    // 更新时也执行权限检查
    checkPermission(el, binding)
  },
}

export default permission
