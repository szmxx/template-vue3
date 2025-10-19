import { refreshToken } from '@/api/auth'
import TokenManager from '@/utils/token'

// 存储正在刷新token的Promise，避免并发请求时多次刷新
let refreshingPromise: Promise<string> | null = null
/**
 * 刷新token的函数
 */
export async function executeRefreshToken(): Promise<string> {
  // 如果已经在刷新token，则返回同一个Promise
  if (refreshingPromise) {
    return refreshingPromise
  }

  const refreshTokenValue = TokenManager.getRefreshToken()
  // 获取存储的refreshToken
  if (!refreshTokenValue) {
    throw new Error('No refresh token available')
  }

  // 创建刷新token的Promise
  refreshingPromise = refreshTokenRequest(refreshTokenValue).finally(() => {
    // 清空Promise引用
    refreshingPromise = null
  })

  return refreshingPromise
}

/**
 * 实际发送刷新token请求的函数
 */
async function refreshTokenRequest(token: string): Promise<string> {
  try {
    // 使用封装的 request 实例发送请求
    const response = await refreshToken({ refreshToken: token })
    if (response.token) {
      // 存储新的token
      TokenManager.setToken(response.token)
      if (response.refreshToken) {
        TokenManager.setToken(response.refreshToken)
      }
      return response.token
    }
    else {
      throw new Error('Failed to refresh token')
    }
  }
  catch (error) {
    // 类型缩小，判断是否为 Error 实例
    if (error instanceof Error) {
      throw new Error(error.message || 'Failed to refresh token')
    }
    throw new Error('Failed to refresh token')
  }
}
