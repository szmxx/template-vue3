import type { RouteRecordRaw } from 'vue-router'
import BlankLayout from '@/layout/BlankLayout/index.vue'

// 使用 import.meta.glob 自动导入所有路由模块
const files = import.meta.glob('./*.ts', { eager: true, import: 'default' })

const routes: RouteRecordRaw[] = []

for (const [, module] of Object.entries(files)) {
  // 确保模块存在且是路由配置对象
  if (module) {
    // 如果是单个路由对象
    if (isRouteRecordRaw(module)) {
      // 设置默认布局组件
      if (!module.component) {
        module.component = BlankLayout
      }
      routes.push(module)
    }
    // 如果是路由数组
    else if (Array.isArray(module)) {
      module.forEach((route) => {
        if (isRouteRecordRaw(route)) {
          if (!route.component) {
            route.component = BlankLayout
          }
          routes.push(route)
        }
      })
    }
  }
}

/**
 * 类型守卫：检查是否为 RouteRecordRaw
 */
function isRouteRecordRaw(route: any): route is RouteRecordRaw {
  return typeof route === 'object' && route !== null && ('path' in route || 'name' in route)
}

export default routes
