import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/blank',
    name: 'BlankLayoutPage',
    component: () => import('@/views/BlankLayoutPage/index.vue'),
    meta: {
      key: 'blankLayout',
      noAuth: true,
    },
  },
  {
    path: '/top-menu',
    name: 'TopMenuLayoutPage',
    component: () => import('@/views/TopMenuLayoutPage/index.vue'),
    meta: {
      key: 'topMenuLayout',
      noAuth: true,
    },
  },
  {
    path: '/main',
    name: 'MainLayoutPage',
    component: () => import('@/views/MainLayoutPage/index.vue'),
    meta: {
      key: 'mainLayout',
      noAuth: true,
    },
  },
  {
    path: '/three-column',
    name: 'ThreeColumnLayoutPage',
    component: () => import('@/views/ThreeColumnLayoutPage/index.vue'),
    meta: {
      key: 'threeColumnLayout',
      noAuth: true,
    },
  },
]

export default routes
