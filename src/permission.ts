import NProgress from 'nprogress'
import i18n from '@/locales'
import router from '@/router'
import TokenManager from '@/utils/token'

// 路由守卫
router.beforeEach((to, from, next) => {
  NProgress.start()
  // 检查目标页面是否需要认证
  const requiresAuth = !to.meta?.noAuth
  const isAuthenticated = TokenManager.isAuthenticated()
  if (requiresAuth && !isAuthenticated) {
    // 需要认证但未登录，重定向到登录页
    next({
      path: '/login',
      query: { redirect: encodeURIComponent(to.fullPath) },
    })
  }
  else if (to.path === '/login' && isAuthenticated) {
    // 已登录用户访问登录页，重定向到首页
    next('/')
  }
  else {
    next()
  }
})

router.afterEach((to) => {
  // 设置页面标题
  const titlePrefix = to.meta?.key
  if (titlePrefix) {
    // 尝试从对应的语言包中获取翻译后的标题
    const translatedTitle = i18n.global.t(`route.${titlePrefix}`)
    document.title = translatedTitle
  }
  else {
    // 如果没有设置特定标题，使用默认标题
    document.title = 'Home'
  }
  NProgress.done()
})
