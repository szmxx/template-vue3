import type { RouteRecordRaw } from 'vue-router'

export const transitionRoute: RouteRecordRaw = {
  path: '/transition',
  name: 'TransitionDemo',
  component: () => import('@/views/TransitionDemo/index.vue'),
  meta: {
    key: 'transition',
    noAuth: true,
  },
  children: [
    {
      path: 'collapsible-handle',
      name: 'CollapsibleHandle',
      component: () => import('@/views/TransitionDemo/CollapsibleHandleDemo.vue'),
      meta: {
        key: '',
        noAuth: true,
      },
    },
    {
      path: 'view-transition',
      name: 'ViewTransitionDemo',
      component: () => import('@/views/TransitionDemo/ViewTransitionDemo.vue'),
      meta: {
        key: 'view-transition',
        noAuth: true,
      },
    },
  ],
}

export default transitionRoute
