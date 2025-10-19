import type { App } from 'vue'
import type { RouteRecordRaw } from 'vue-router'
import { createRouter, createWebHistory } from 'vue-router'
import routes from './routes'

// 定义基础路由
export const constantRoutes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/Home/index.vue'),
    meta: {
      key: 'home',
      noAuth: true,
    },
  },
]

export const AsyncRoutes = [...routes]
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [...constantRoutes, ...AsyncRoutes, {
    path: '/:pathMatch(.*)*',
    name: '404',
    component: () => import('@/views/NotFound/index.vue'),
    meta: {
      noAuth: true,
    },
  }],
})

// 重置路由方法
export function resetRouter(): void {
  router.getRoutes().forEach((route) => {
    const { name } = route
    if (name) {
      router.hasRoute(name) && router.removeRoute(name)
    }
  })
}

export function addRoutes(routes: RouteRecordRaw[]) {
  routes.forEach((route) => {
    const { name } = route
    if (name) {
      router.hasRoute(name) && router.removeRoute(name)
    }
    router.addRoute(route)
  })
}

export function install(app?: App) {
  if (app) {
    app.use(router)
  }
}

export default router
