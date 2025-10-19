import type { Method } from 'alova'
import TokenManager from '@/utils/token'
import { executeRefreshToken } from './auth'

export function onRequest(method: Method<any>) {
  // 默认拦截器
  const token = TokenManager.getToken()
  if (token) {
    method.config.headers.Authorization = `Bearer ${token}`
  }
  method.config.headers['Content-Type'] = 'application/json'
}

export async function onResponse(response: Response) {
  const result = await response.json()
  if (result.code === 200 || result.success) {
    return result.data || result
  }
  return Promise.reject(result)
}

const REFRESH_WHITELIST = ['/auth/refreshToken', '/auth/sso']
export async function onError(error: any, method: Method<any>) {
  if (error.response) {
    const { status } = error.response
    switch (status) {
      case 401:
        // !permission auth fail, but it's not refresh token request
        if (!REFRESH_WHITELIST.includes(error.config.url)) {
          try {
          // 刷新token并重新发送请求
            const newToken = await executeRefreshToken()
            method.config.headers.Authorization = `Bearer ${newToken}`
            // 重新发送原始请求
            return await method.send()
          }
          catch (refreshError) {
            console.error('未授权，请重新登录')
            TokenManager.clearAllTokens()
            window.location.href = `/login?redirect=${encodeURIComponent(window.location.pathname + window.location.search)}`
            return Promise.reject(refreshError)
          }
        }
        break
      case 403:
        console.error('拒绝访问')
        break
      case 404:
        console.error('请求资源不存在')
        break
      case 500:
        console.error('服务器错误')
        break
      default:
        console.error('网络错误')
    }
  }
  else {
    console.error('网络连接失败')
  }
}
